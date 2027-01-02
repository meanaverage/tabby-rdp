// Remote cursors with Retina (src/remoteCursor.ts): IronRDP delivers a cropped, ≤32px pointer PNG for the remote
// session's scale and the browser multiplies CSS cursors by devicePixelRatio again. The helper restates the bitmap's
// density so scaled desktops draw the cursor at its intended size, and leaves Standard pointers as IronRDP sets them.
// Runs against the built plugin: npm run build && npm run test:unit
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { fitCursorStyle, watchRemoteCursor } = require('../../dist/remoteCursor.js')

/** A PNG header with the given dimensions; enough for the cursor's size, which is all the helper reads. */
function png (width: number, height: number): string {
    const bytes = Buffer.alloc(24)
    bytes.write('\x89PNG\r\n\x1a\n', 0, 'latin1')
    bytes.writeUInt32BE(13, 8)
    bytes.write('IHDR', 12, 'latin1')
    bytes.writeUInt32BE(width, 16)
    bytes.writeUInt32BE(height, 20)
    return 'data:image/png;base64,' + bytes.toString('base64')
}

const cursorStyle = (width: number, height: number, hotX: number, hotY: number, fallback = ' default') =>
    `url(${png(width, height)}) ${hotX} ${hotY},${fallback}`

test('Standard remote scale leaves IronRDP cursor styles untouched', () => {
    const style = cursorStyle(14, 22, 4, 4)
    assert.equal(fitCursorStyle(style, { remoteScale: 1, imageSet: true }), style)
    assert.equal(fitCursorStyle(style, { remoteScale: 1.0, imageSet: true }), style)
})

test('Retina capped cursor uses image-set density with the 32px cap compensation and scaled hotspot', () => {
    const data = png(21, 32)
    const style = `url(${data}) 3 3, default`
    const fitted = fitCursorStyle(style, { remoteScale: 1.5, imageSet: true })
    // Shown at 0.77 of its 32 pixels: density 1 / 0.77 = 1.2987; hotspot 3 / 1.2987 -> 2 CSS px.
    assert.equal(fitted, `image-set(url("${data}") 1.2987x) 2 2, default`)
    // The same capped pointer at 200% keeps the compensation.
    assert.equal(fitCursorStyle(style, { remoteScale: 2, imageSet: true }), `image-set(url("${data}") 1.2987x) 2 2, default`)
})

test('Retina uncapped cursor is shown at its own pixel size and keeps its fallback', () => {
    const data = png(17, 30)
    const style = `url(${data}) 3 5, pointer`
    assert.equal(fitCursorStyle(style, { remoteScale: 1.5, imageSet: true }),
        `image-set(url("${data}") 1.5x) 2 3, pointer`)
})

test('a cursor has the size its pixels have in the picture of the desktop', () => {
    const data = png(17, 30)
    const style = `url(${data}) 4 5, default`
    // At 125% the desktop is drawn with 1.25 of its pixels to each of the page's, on any screen, and so is the cursor.
    assert.equal(fitCursorStyle(style, { remoteScale: 1.25, imageSet: true }),
        `image-set(url("${data}") 1.25x) 3 4, default`)
})

test('other cursors, malformed data and browsers without image-set are left alone', () => {
    const style = cursorStyle(21, 32, 3, 3)
    for (const input of ['default', 'none', 'pointer', 'url(data:image/svg+xml;base64,AAAA) 1 1', 'url(data:image/png;base64,AAAA) 1 1, default']) {
        assert.equal(fitCursorStyle(input, { remoteScale: 1.5, imageSet: true }), input)
    }
    assert.equal(fitCursorStyle(style, { remoteScale: 1.5, imageSet: false }), style)
})

test('watching the canvas rewrites cursor style changes and follows remote scale changes', () => {
    let callback: (() => void) | null = null
    const original = (globalThis as any).MutationObserver
    class Observer {
        constructor (fn: () => void) { callback = fn }
        observe (): void { }
        disconnect (): void { callback = null }
    }
    ;(globalThis as any).MutationObserver = Observer
    try {
        const canvas: any = { style: { cursor: '' } }
        let scale = 1.5
        const handle = watchRemoteCursor(canvas, () => ({ remoteScale: scale }), true)
        assert.ok(handle)
        const data = png(21, 32)
        const raw = `url(${data}) 3 3, default`
        // IronRDP's component sets the cursor directly; the observer rewrites it without looping on its own write.
        canvas.style.cursor = raw
        callback!()
        assert.equal(canvas.style.cursor, `image-set(url("${data}") 1.2987x) 2 2, default`)
        callback!()
        assert.equal(canvas.style.cursor, `image-set(url("${data}") 1.2987x) 2 2, default`)
        // Switching back to Standard restores IronRDP's style; Retina transforms it again.
        scale = 1
        handle.refresh()
        assert.equal(canvas.style.cursor, raw)
        scale = 1.5
        handle.refresh()
        assert.equal(canvas.style.cursor, `image-set(url("${data}") 1.2987x) 2 2, default`)
        handle.dispose()
        assert.equal(callback, null, 'the observer is disconnected')
        canvas.style.cursor = raw
        assert.equal(canvas.style.cursor, raw)
    } finally {
        ;(globalThis as any).MutationObserver = original
    }
})

test('a capped cursor is not drawn larger than the remote\'s pixels at a small scale', () => {
    const data = png(21, 32)
    assert.equal(fitCursorStyle(`url(${data}) 3 3, default`, { remoteScale: 1.25, imageSet: true }), `image-set(url("${data}") 1.25x) 2 2, default`)
})

test('the reported cropped side distinguishes natural and reduced cursors at both Retina scales', () => {
    for (const remoteScale of [1.5, 2]) {
        for (const side of [31, 32, 35, 38, 64]) {
            const bitmap = Math.min(side, 32)
            const data = png(18, bitmap).replace(';base64', `;rdp-side=${side};base64`)
            const style = `url("${data}") 6 6, default`
            const density = Number((remoteScale * bitmap / side).toFixed(4))
            const hot = Math.round(6 / density)
            const fallback = side / remoteScale > 32 ? `, url("${data}") 6 6` : ''
            const expected = `image-set(url("${data}") ${density}x) ${hot} ${hot}${fallback}, default`
            assert.equal(fitCursorStyle(style, { remoteScale, imageSet: true }), density === 1 ? style : expected)
        }
    }
})

test('a reduced cursor that rounding left one pixel under the cap keeps its reported size', () => {
    const data = png(20, 31).replace(';base64', ';rdp-side=49;base64')
    const style = `url("${data}") 6 6, default`
    // 2 picture pixels to each of the page's, over the 49 / 31 the bitmap was reduced by.
    assert.equal(fitCursorStyle(style, { remoteScale: 2, imageSet: true }), `image-set(url("${data}") 1.2653x) 5 5, default`)
})

test('a bitmap that cannot come from the reported side is left as it is', () => {
    for (const [bitmap, side] of [[30, 49], [32, 49], [33, 49], [31, 33], [31, 32], [30, 31], [32, 31], [32, 385], [31, 389], [32, 65536]]) {
        const style = `url("${png(18, bitmap).replace(';base64', `;rdp-side=${side};base64`)}") 6 6, default`
        assert.equal(fitCursorStyle(style, { remoteScale: 2, imageSet: true }), style)
    }
})
