/**
 * IronRDP fits remote cursors to a browser CSS cursor: it crops the transparent margin and scales the visible bitmap
 * down to 32 pixels, then sets `cursor: url(data:image/png;base64,...) x y`. The browser treats that bitmap as 1x and
 * multiplies it by `devicePixelRatio`. With Retina (remote scale > 100%), the remote bitmap is already scaled to the
 * remote DPI, so a 48x48 Windows pointer arrives at 32px and the browser displays it at 48 physical pixels or more:
 * the visible arrow fills the whole 32px box instead of its original ~35px at 150%, which makes it look oversized.
 *
 * Declare the bitmap's density through `image-set()` instead: the browser then draws it at the intended physical size
 * rather than scaling it a second time. When IronRDP has cropped and capped the bitmap, the original visible size is
 * already lost; capped pointers get a small compensation for the usual Windows cursor margins (measured at 150%:
 * visible arrow 23x35 in a 48x48 bitmap; I-beam 18x38). Uncapped bitmaps keep their exact size.
 */

/** Remote cursor style as IronRDP's component sets it. */
const URL_CURSOR = /^url\((?:(["']?)(data:image\/png;base64,[^"')\s]+)\1)\)\s+(-?\d+)\s+(-?\d+)(\s*,\s*.+)?$/

/** IronRDP's `MAX_CURSOR_SIZE`: a pointer bitmap with this longest side was scaled down by it. */
const MAX_CURSOR_SIZE = 32

/**
 * Longest visible side of typical Windows cursors relative to IronRDP's 32px cap: a 48x48 arrow at 150% has a 35px
 * visible side, the I-beam 38px, the hand 35px (average about 0.77 of 32). Capped cursors are displayed near this size.
 */
const CAPPED_VISIBLE_RATIO = 0.77

export interface CursorScale {
    /** Local `window.devicePixelRatio`. */
    dpr: number
    /** Remote session scale, e.g. 1.5 for 150%. */
    remoteScale: number
    /** Whether CSS `cursor: image-set()` is supported; defaults to a feature check in the page. */
    imageSet?: boolean
}

export interface RemoteCursorHandle {
    /** Recompute the displayed cursor after the remote scale changes. */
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

/** Rewrite an IronRDP PNG cursor for the local screen density and remote scale; anything else is returned as it is. */
export function fitCursorStyle (style: string, { dpr, remoteScale, imageSet = supportsImageSetCursor() }: CursorScale): string {
    if (!imageSet || !(remoteScale > 1.05) || !(dpr > 0)) { return style }
    const match = URL_CURSOR.exec(style)
    if (!match) { return style }
    const [, , data, hotX, hotY, fallback = ', default'] = match
    const size = pngSize(data)
    if (!size) { return style }
    const capped = Math.max(size.width, size.height) === MAX_CURSOR_SIZE
    // Physical pixels per bitmap pixel. Uncapped bitmaps already match the remote display; capped ones lost their
    // margins and are restored to the ratio above.
    const physicalPerPixel = capped ? Math.max(1, CAPPED_VISIBLE_RATIO * dpr) : dpr / remoteScale
    const density = dpr / physicalPerPixel
    const rounded = Number(density.toFixed(4))
    const x = Math.max(0, Math.round(Number(hotX) / rounded))
    const y = Math.max(0, Math.round(Number(hotY) / rounded))
    return `image-set(url("${data}") ${rounded}x) ${x} ${y}${fallback}`
}

/** Whether this browser accepts `image-set()` in `cursor`. */
export function supportsImageSetCursor (): boolean {
    return typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
        && CSS.supports('cursor', 'image-set(url("data:image/png;base64,") 1x) 0 0, default')
}

const defaultDpr = (): number => window.devicePixelRatio || 1

/**
 * Adjust the cursors IronRDP writes on its canvas in place. The component's own cursor callback sets `canvas.style.cursor`
 * directly; observing the canvas lets this run without changing the vendored component, and it reapplies the current
 * cursor when the remote scale or the screen's density changes. Returns null where the page has no MutationObserver.
 */
export function watchRemoteCursor (
    canvas: HTMLCanvasElement, remoteScale: () => number, dpr: () => number = defaultDpr,
    imageSet = supportsImageSetCursor(),
): RemoteCursorHandle | null {
    if (typeof MutationObserver !== 'function') { return null }
    let raw = canvas.style.cursor ?? ''
    let applied = ''
    let active = true
    const apply = (value: string): void => {
        raw = value
        const next = fitCursorStyle(raw, { dpr: dpr(), remoteScale: remoteScale(), imageSet })
        applied = next
        if (next !== canvas.style.cursor) { canvas.style.cursor = next }
    }
    // The screen's density changes without a word from the remote: the window moves to another screen, or the page is
    // zoomed. A desktop whose size follows its pane is resized then, one of a fixed size is not. A media query tells
    // of leaving one density only, so each change asks for the next.
    let density: MediaQueryList | null = null
    const densityChanged = (): void => {
        watchDensity()
        apply(raw)
    }
    const watchDensity = (): void => {
        density?.removeEventListener('change', densityChanged)
        density = typeof matchMedia === 'function' ? matchMedia(`(resolution: ${dpr()}dppx)`) : null
        density?.addEventListener('change', densityChanged)
    }
    const observer = new MutationObserver(() => {
        if (!active) { return }
        const current = canvas.style.cursor ?? ''
        // Our own writes match `applied`; any other value was set by IronRDP or a cursor override.
        if (current !== applied) { apply(current) }
    })
    observer.observe(canvas, { attributes: true, attributeFilter: ['style'] })
    watchDensity()
    apply(raw)
    return {
        refresh (): void {
            if (active) { apply(raw) }
        },
        dispose (): void {
            active = false
            observer.disconnect()
            density?.removeEventListener('change', densityChanged)
            density = null
        },
    }
}
