/**
 * IronRDP crops transparent margins and fits the bitmap to 32 pixels. Its PNG data URL
 * carries the longest side before fitting so the cursor can follow the desktop zoom.
 * Older clients omit that parameter and need an estimate at the cap.
 */

/** Remote cursor style as IronRDP's component sets it. */
const URL_CURSOR = /^url\((?:(["']?)(data:image\/png(?:;rdp-side=(\d+))?;base64,[^"')\s]+)\1)\)\s+(-?\d+)\s+(-?\d+)(\s*,\s*.+)?$/

/** IronRDP's `MAX_CURSOR_SIZE`: the longest side allowed after fitting. */
const MAX_CURSOR_SIZE = 32

/** The longest side of a pointer IronRDP decodes (a large pointer's, MS-RDPBCGR 2.2.9.1.1.4.11). */
const MAX_POINTER_SIZE = 384

/**
 * Longest visible side of typical Windows cursors relative to IronRDP's 32px cap: a 48x48 arrow at 150% has a 35px
 * visible side, the I-beam 38px, the hand 35px (average about 0.77 of 32). Capped cursors are displayed near this size.
 */
const CAPPED_VISIBLE_RATIO = 0.77

export interface CursorScale {
    /** The remote session's scale, e.g. 1.5 for 150%: how large it draws its pointers. */
    remoteScale: number
    /** The remote's pixels to each of the page's in the picture as it is shown; the session's scale when not given. */
    pictureScale?: number
    /** Whether CSS `cursor: image-set()` is supported; defaults to a feature check in the page. */
    imageSet?: boolean
}

export interface RemoteCursorHandle {
    /** Recompute the displayed cursor after the scale changed without the canvas changing. */
    refresh (): void
    /** Stop observing the canvas. */
    dispose (): void
}

function pngSize (dataUrl: string): { width: number, height: number } | null {
    const comma = dataUrl.indexOf(',')
    if (comma < 0) { return null }
    try {
        // The PNG header (signature, IHDR length and type, width, height) fits in the first 24 bytes: 32 base64 chars.
        const bytes = atob(dataUrl.slice(comma + 1, comma + 33))
        if (bytes.length < 24 || bytes.slice(0, 8) !== '\x89PNG\r\n\x1a\n' || bytes.slice(12, 16) !== 'IHDR') { return null }
        const uint32 = (offset: number) => ((bytes.charCodeAt(offset) << 24) | (bytes.charCodeAt(offset + 1) << 16)
            | (bytes.charCodeAt(offset + 2) << 8) | bytes.charCodeAt(offset + 3)) >>> 0
        const width = uint32(16), height = uint32(20)
        return width > 0 && height > 0 ? { width, height } : null
    } catch {
        return null
    }
}

/**
 * The longest side IronRDP gives a pointer's bitmap, from the side it reports: its own up to the cap. Above it the side is
 * scaled in floating point and cut to whole pixels, as here, which leaves some one short of the cap (49 becomes 31).
 */
function fittedSide (original: number): number {
    return original <= MAX_CURSOR_SIZE ? original : Math.trunc(original * (MAX_CURSOR_SIZE / original))
}

/**
 * Rewrite an IronRDP PNG cursor for the remote scale; anything else is returned as it is. The result is the same on every
 * screen: a density gives the cursor a size in the page's own pixels, in which the desktop's picture is drawn as well.
 */
export function fitCursorStyle (style: string, { remoteScale, pictureScale = remoteScale, imageSet = supportsImageSetCursor() }: CursorScale): string {
    if (!imageSet || !(remoteScale > 1.05) || !(pictureScale > 0) || !Number.isFinite(pictureScale)) { return style }
    const match = URL_CURSOR.exec(style)
    if (!match) { return style }
    const [, , data, side, hotX, hotY, fallback = ', default'] = match
    const size = pngSize(data)
    if (!size) { return style }
    const longest = Math.max(size.width, size.height)
    const original = Number(side)
    if (side !== undefined && (original > MAX_POINTER_SIZE || fittedSide(original) !== longest)) { return style }
    const reduction = side !== undefined ? original / longest
        : longest === MAX_CURSOR_SIZE ? Math.max(1, CAPPED_VISIBLE_RATIO * remoteScale) : 1
    const density = pictureScale / reduction
    const rounded = Number(density.toFixed(4))
    if (rounded === 1) { return style }
    const x = Math.max(0, Math.round(Number(hotX) / rounded))
    const y = Math.max(0, Math.round(Number(hotY) / rounded))
    const fitted = `image-set(url("${data}") ${rounded}x) ${x} ${y}`
    // A browser draws no cursor larger than 128 pixels, and none larger than 32 that would reach past the page's edge: it
    // takes the next one then, which is the remote's own as IronRDP gave it, not the computer's arrow.
    return Math.max(size.width, size.height) / rounded > MAX_CURSOR_SIZE ? `${fitted}, url("${data}") ${hotX} ${hotY}${fallback}` : fitted + fallback
}

/** Whether this browser accepts `image-set()` in `cursor`. */
export function supportsImageSetCursor (): boolean {
    return typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
        && CSS.supports('cursor', 'image-set(url("data:image/png;base64,") 1x) 0 0, default')
}

/**
 * Adjust the cursors IronRDP writes on its canvas in place. The component's own cursor callback sets `canvas.style.cursor`
 * directly; observing the canvas lets this run without changing the vendored component. The current cursor is fitted
 * again whenever the canvas has other pixels (its width and height) or is shown at another size, which the component
 * sets on an element around it, some time after it was asked to. Returns null where the page has no MutationObserver.
 */
export function watchRemoteCursor (
    canvas: HTMLCanvasElement, scale: () => Omit<CursorScale, 'imageSet'>, imageSet = supportsImageSetCursor(),
): RemoteCursorHandle | null {
    if (typeof MutationObserver !== 'function') { return null }
    let raw = canvas.style.cursor ?? ''
    let applied = ''
    let active = true
    const apply = (value: string): void => {
        raw = value
        const next = fitCursorStyle(raw, { ...scale(), imageSet })
        applied = next
        if (next !== canvas.style.cursor) { canvas.style.cursor = next }
    }
    const observer = new MutationObserver(() => {
        if (!active) { return }
        const current = canvas.style.cursor ?? ''
        // Our own writes match `applied`; any other value was set by IronRDP or a cursor override. With the cursor as it
        // was, the picture's size may have changed.
        apply(current === applied ? raw : current)
    })
    observer.observe(canvas, { attributes: true, attributeFilter: ['style', 'width', 'height'] })
    const shown = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { if (active) { apply(raw) } }) : null
    shown?.observe(canvas)
    apply(raw)
    return {
        refresh (): void {
            if (active) { apply(raw) }
        },
        dispose (): void {
            active = false
            observer.disconnect()
            shown?.disconnect()
        },
    }
}
