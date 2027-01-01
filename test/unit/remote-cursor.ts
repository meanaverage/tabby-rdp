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
    assert.equal(fitCursorStyle(style, { dpr: 1.5, remoteScale: 1, imageSet: true }), style)
    assert.equal(fitCursorStyle(style, { dpr: 1.5, remoteScale: 1.0, imageSet: true }), style)
})

test('Retina capped cursor uses image-set density with the 32px cap compensation and scaled hotspot', () => {
    const data = png(21, 32)
    const style = `url(${data}) 3 3, default`
    const fitted = fitCursorStyle(style, { dpr: 1.5, remoteScale: 1.5, imageSet: true })
    // 0.77 * 1.5 physical px per PNG px -> density 1.5 / 1.155 = 1.2987; hotspot 3 / 1.2987 -> 2 CSS px.
    assert.equal(fitted, `image-set(url("${data}") 1.2987x) 2 2, default`)
    // The same capped pointer at 200% (density 1 / 0.77) keeps the compensation.
    assert.equal(fitCursorStyle(style, { dpr: 2, remoteScale: 2, imageSet: true }), `image-set(url("${data}") 1.2987x) 2 2, default`)
})

test('Retina uncapped cursor is shown at its own pixel size and keeps its fallback', () => {
    const data = png(17, 30)
    const style = `url(${data}) 3 5, pointer`
    assert.equal(fitCursorStyle(style, { dpr: 1.5, remoteScale: 1.5, imageSet: true }),
        `image-set(url("${data}") 1.5x) 2 3, pointer`)
})

test('a remote scale that differs from the local DPR scales by both ratios', () => {
    const data = png(17, 30)
    const style = `url(${data}) 4 5, default`
    // Remote 125% pixels on a 150% screen: 1.2 physical pixels per PNG pixel -> density 1.5 / 1.2 = 1.25.
    assert.equal(fitCursorStyle(style, { dpr: 1.5, remoteScale: 1.25, imageSet: true }),
        `image-set(url("${data}") 1.25x) 3 4, default`)
})

test('other cursors, malformed data and browsers without image-set are left alone', () => {
    const style = cursorStyle(21, 32, 3, 3)
    for (const input of ['default', 'none', 'pointer', 'url(data:image/svg+xml;base64,AAAA) 1 1', 'url(data:image/png;base64,AAAA) 1 1, default']) {
        assert.equal(fitCursorStyle(input, { dpr: 1.5, remoteScale: 1.5, imageSet: true }), input)
    }
    assert.equal(fitCursorStyle(style, { dpr: 1.5, remoteScale: 1.5, imageSet: false }), style)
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
        const handle = watchRemoteCursor(canvas, () => scale, () => 1.5, true)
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

test('a screen of another density fits the cursor again, each time, until the connection ends', () => {
    const originals = { MutationObserver: (globalThis as any).MutationObserver, matchMedia: (globalThis as any).matchMedia }
    const queries: { media: string, listeners: Set<() => void> }[] = []
    ;(globalThis as any).MutationObserver = class { observe (): void { } disconnect (): void { } }
    ;(globalThis as any).matchMedia = (media: string) => {
        const listeners = new Set<() => void>()
        queries.push({ media, listeners })
        return { addEventListener: (_: string, f: () => void) => listeners.add(f), removeEventListener: (_: string, f: () => void) => listeners.delete(f) }
    }
    const listening = () => queries.filter(({ listeners }) => listeners.size).map(({ media }) => media)
    /** What the page does as its density leaves `dpr`. */
    const leave = (dpr: number) => queries.filter(({ media }) => media === `(resolution: ${dpr}dppx)`).forEach(({ listeners }) => [...listeners].forEach(f => f()))
    try {
        const data = png(17, 30), raw = `url(${data}) 4 6, default`
        const canvas: any = { style: { cursor: raw } }
        let dpr = 2
        const handle = watchRemoteCursor(canvas, () => 2, () => dpr, true)
        assert.ok(handle)
        assert.equal(canvas.style.cursor, `image-set(url("${data}") 2x) 2 3, default`)
        // To a screen of 100%, and on to one of 150%: the remote's pixels keep their share of the picture.
        dpr = 1
        leave(2)
        assert.equal(canvas.style.cursor, `image-set(url("${data}") 2x) 2 3, default`)
        assert.deepEqual(listening(), ['(resolution: 1dppx)'])
        const capped = png(21, 32), cappedRaw = `url(${capped}) 3 3, default`
        canvas.style.cursor = cappedRaw
        handle.dispose()
        assert.deepEqual(listening(), [], 'nothing listens after the connection')
        const second = watchRemoteCursor(canvas, () => 2, () => dpr, true)
        assert.ok(second)
        const atOne = canvas.style.cursor
        dpr = 2
        leave(1)
        assert.notEqual(canvas.style.cursor, atOne, 'a capped cursor is fitted to the new density')
        assert.deepEqual(listening(), ['(resolution: 2dppx)'])
        second.dispose()
        assert.deepEqual(listening(), [])
    } finally {
        Object.assign(globalThis, originals)
    }
})
