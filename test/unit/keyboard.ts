// The keyboard's router (src/keyboard.ts), with Tabby's modules stubbed: a key typed while a desktop has the focus
// though its pane isn't the one the user is in goes nowhere, view only or not, rather than on to IronRDP, whose listener
// comes after the router's and only looks at the focus (security review, findings 7 and 8). Runs against the built
// plugin: npm run build && npm run test:unit
import { test } from 'node:test'
import assert from 'node:assert/strict'
import Module, { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

const decorator = () => () => undefined
const stubs: Record<string, unknown> = {
    '@angular/core': { Injectable: decorator, Component: decorator, NgZone: class { }, ViewEncapsulation: {} },
    'tabby-core': new Proxy({}, { get: (_, key) => key === '__esModule' ? undefined : class { } }),
    'tabby-settings': new Proxy({}, { get: (_, key) => key === '__esModule' ? undefined : class { } }),
    'tabby-terminal': new Proxy({}, { get: (_, key) => key === '__esModule' ? undefined : class { } }),
}
const load = (Module as any)._load
;(Module as any)._load = function (request: string, ...rest: unknown[]) {
    return request in stubs ? stubs[request] : load.call(this, request, ...rest)
}
const { DesktopKeyboard } = require('../../dist/keyboard.js')
import { FakeElement, installDocument } from './support/dom.js'

/** A pane of Tabby's, with a desktop's component in it. */
function pane (type: string) {
    const element = new FakeElement()
    const desktop = element.appendChild(new FakeElement('iron-remote-desktop'))
    return { profile: { type }, element: { nativeElement: element }, desktop }
}

/** A key event as the router gets it: whether it was stopped there. */
function key (type: string, code: string) {
    return {
        type, code, key: code.replace(/^Key/, '').toLowerCase(), location: 0, repeat: false,
        shiftKey: false, altKey: false, ctrlKey: false, metaKey: false,
        stopped: false, prevented: false,
        stopImmediatePropagation () { this.stopped = true },
        preventDefault () { this.prevented = true },
    }
}

test('typing into all retains AltGraph character semantics for other Unicode desktops', t => {
    const page = installDocument(); t.after(page.restore)
    const current = pane('rdp'), app = { activeTab: current }, mirrored: any[] = []
    const desktop = { isVisible: () => true, isViewOnly: () => false, settings: () => ({ macShortcuts: false }),
        isBroadcast: () => false, pasteClipboardFiles: () => false,
        broadcastKey: (_pane: unknown, _type: string, init: unknown) => mirrored.push(init) }
    const keyboard = new DesktopKeyboard(app, {}, desktop, {})
    current.desktop.focus()
    keyboard.route(Object.assign(key('keydown', 'KeyQ'), { key: '@', ctrlKey: true, altKey: true, getModifierState: (name: string) => name === 'AltGraph' }))
    assert.equal(mirrored.length, 1)
    assert.equal(mirrored[0].modifierAltGraph, true)
})

test('a key typed while a desktop has the focus in a pane the user isn\'t in goes nowhere, view only or not', t => {
    const page = installDocument()
    t.after(page.restore)
    const app = { activeTab: null as unknown }
    const viewOnly = new Set<unknown>()
    const mirrored: string[] = []
    const desktop = {
        isVisible: () => true,
        isViewOnly: (p: unknown) => viewOnly.has(p),
        isBroadcast: () => false,
        pasteClipboardFiles: () => false,
        settings: () => ({ macShortcuts: false }),
        broadcastKey: (_p: unknown, type: string, init: { code: string }) => mirrored.push(`${type} ${init.code}`),
    }
    const keyboard = new DesktopKeyboard(app, {}, desktop, {})
    const route = (event: ReturnType<typeof key>) => {
        keyboard.route(event)
        return event.stopped && event.prevented
    }
    const office = pane('rdp')
    const lab = pane('rdp')
    const settings = { title: 'Settings' }

    // In the pane the user is in, the key goes on to IronRDP.
    app.activeTab = office
    office.desktop.focus()
    assert.equal(route(key('keydown', 'KeyA')), false)
    // Ctrl+Tab to Settings left the focus on the desktop (finding 8): stopped, keydown and keyup.
    app.activeTab = settings
    assert.equal(route(key('keydown', 'KeyP')), true)
    assert.equal(route(key('keyup', 'KeyP')), true)
    // The pointer passed over another pane's desktop (finding 7): stopped.
    app.activeTab = office
    lab.desktop.focus()
    assert.equal(route(key('keydown', 'KeyW')), true)
    // View only: stopped there as everywhere.
    viewOnly.add(lab)
    assert.equal(route(key('keydown', 'KeyW')), true)
    // Nothing else is the router's: a terminal's keys go on.
    const typing = new FakeElement('textarea')
    typing.focus()
    assert.equal(route(key('keydown', 'KeyL')), false)
    // Only the key typed in front went on to the desktop (and, typing into all, would to the others).
    assert.deepEqual(mirrored, ['keydown KeyA'])
})

test('a shortcut switching tabs between capture and routing does not reach the previous desktop', t => {
    const page = installDocument(); t.after(page.restore)
    const current = pane('rdp'), app = { activeTab: current as unknown }, mirrored: string[] = []
    const desktop = { isVisible: () => true, isViewOnly: () => false, settings: () => ({ macShortcuts: false }),
        isBroadcast: () => false, pasteClipboardFiles: () => false,
        broadcastKey: (_pane: unknown, _type: string, init: { code: string }) => mirrored.push(init.code) }
    const keyboard = new DesktopKeyboard(app, {}, desktop, {})
    const event = Object.assign(key('keydown', 'Digit3'), { key: '3', ctrlKey: true })
    current.desktop.focus()
    keyboard.startedOn.set(event, current)
    // The host's document listener has switched tabs, while the previous desktop still has DOM focus.
    app.activeTab = { title: 'Settings' }
    keyboard.route(event)
    assert.equal(event.stopped, true)
    assert.equal(event.prevented, true)
    assert.deepEqual(mirrored, [])
})

test('files copied here are offered for ⌘V and Ctrl+V with Mac-style shortcuts, and Ctrl+V without', async t => {
    const page = installDocument(); t.after(page.restore)
    const platform = Object.getOwnPropertyDescriptor(process, 'platform')!
    t.after(() => { Object.defineProperty(process, 'platform', platform) })
    const current = pane('rdp'), app = { activeTab: current }
    let macShortcuts = true, files = true, offers = 0, all = false, toAll = 0
    const mirrored: string[] = []
    const desktop = { isVisible: () => true, isViewOnly: () => false, settings: () => ({ macShortcuts }), isBroadcast: () => all,
        pasteClipboardFiles: () => { offers++; return files }, pasteToAll: () => { toAll++ },
        broadcastKey: (_pane: unknown, type: string, init: { code: string }) => { mirrored.push(`${type} ${init.code}`) } }
    const keyboard = new DesktopKeyboard(app, {}, desktop, {})
    // What IronRDP would get of the key itself, in place of the paste.
    const passed: string[] = []
    keyboard.forward = (event: { code: string }) => { passed.push(event.code) }
    current.desktop.focus()
    const press = async (os: string, mac: boolean, held: Record<string, boolean>) => {
        Object.defineProperty(process, 'platform', { ...platform, value: os })
        macShortcuts = mac; offers = 0; toAll = 0; passed.length = 0; mirrored.length = 0
        const event = Object.assign(key('keydown', 'KeyV'), { key: 'v', shiftKey: false, altKey: false, ctrlKey: false, metaKey: false, repeat: false, ...held })
        keyboard.route(event)
        await new Promise(resolve => setTimeout(resolve))
        return { offers, stopped: !!event.stopped }
    }
    const pasted = { offers: 1, stopped: true }
    assert.deepEqual(await press('darwin', true, { metaKey: true }), pasted, '⌘V')
    assert.deepEqual(await press('darwin', true, { ctrlKey: true }), pasted, 'Ctrl+V with Mac-style shortcuts')
    assert.deepEqual(await press('darwin', false, { ctrlKey: true }), pasted, 'Ctrl+V without them')
    assert.deepEqual(await press('linux', true, { ctrlKey: true }), pasted, 'Ctrl+V elsewhere')
    assert.deepEqual(await press('linux', false, { ctrlKey: true }), pasted, 'Ctrl+V on Linux without Mac-style shortcuts')
    // Other keys with V are not a paste.
    const others: Record<string, boolean>[] = [{ ctrlKey: true, metaKey: true }, { ctrlKey: true, shiftKey: true }, { ctrlKey: true, altKey: true }, {}]
    for (const held of others) {
        assert.equal((await press('darwin', true, held)).offers, 0, JSON.stringify(held))
    }
    // Where ⌘ is the Windows key, ⌘V passes through as that key with V.
    assert.deepEqual(await press('darwin', false, { metaKey: true }), { offers: 0, stopped: false })
    assert.deepEqual(await press('linux', true, { metaKey: true }), { offers: 0, stopped: false })
    // With no files copied, Ctrl+V goes to the remote as it was typed.
    files = false
    assert.deepEqual(await press('darwin', true, { ctrlKey: true }), { offers: 1, stopped: false })
    assert.deepEqual(mirrored, ['keydown KeyV'])
    // Typing into all desktops: Ctrl+V with Mac-style shortcuts routes through pasteToAll.
    all = true
    assert.deepEqual(await press('darwin', true, { ctrlKey: true }), { offers: 0, stopped: true })
    assert.deepEqual([toAll, offers], [1, 0])
})

test('holding V down for a file or broadcast paste swallows repeats and keyup, then lets the next V pass through', t => {
    const page = installDocument(); t.after(page.restore)
    const platform = Object.getOwnPropertyDescriptor(process, 'platform')!
    t.after(() => { Object.defineProperty(process, 'platform', platform) })
    const current = pane('rdp'), app = { activeTab: current }
    let macShortcuts = true, files = true, offers = 0, all = false, toAll = 0
    const mirrored: string[] = []
    const desktop = { isVisible: () => true, isViewOnly: () => false, settings: () => ({ macShortcuts }), isBroadcast: () => all,
        pasteClipboardFiles: () => { offers++; return files }, pasteToAll: () => { toAll++ },
        broadcastKey: (_pane: unknown, type: string, init: { code: string, repeat?: boolean }) => { mirrored.push(`${type} ${init.code}${init.repeat ? ' repeat' : ''}`) } }
    const keyboard = new DesktopKeyboard(app, {}, desktop, {})
    keyboard.forward = () => { }
    current.desktop.focus()
    const route = (type: string, more: object) => {
        const event = Object.assign(key(type, 'KeyV'), { key: 'v', shiftKey: false, altKey: false, ctrlKey: false, metaKey: false, repeat: false, ...more })
        keyboard.route(event)
        return !!event.stopped
    }

    // Single-pane paste on Linux: held V pastes once, repeats and keyup are swallowed, next ordinary V passes through.
    Object.defineProperty(process, 'platform', { ...platform, value: 'linux' })
    macShortcuts = false; files = true; all = false; offers = 0; mirrored.length = 0
    assert.equal(route('keydown', { ctrlKey: true }), true)
    assert.deepEqual(
        [route('keydown', { ctrlKey: true, repeat: true }), route('keydown', { ctrlKey: true, repeat: true }), route('keyup', { ctrlKey: true }), offers],
        [true, true, true, 1],
    )
    assert.deepEqual(mirrored, [])
    assert.deepEqual([route('keydown', {}), route('keyup', {})], [false, false])
    assert.deepEqual(mirrored, ['keydown KeyV', 'keyup KeyV'])

    // Releasing Ctrl before releasing V still swallows the held V's repeats and keyup.
    offers = 0; mirrored.length = 0
    assert.equal(route('keydown', { ctrlKey: true }), true)
    assert.deepEqual([route('keydown', { repeat: true }), route('keyup', {}), offers], [true, true, 1])
    assert.deepEqual(mirrored, [])
    assert.deepEqual([route('keydown', {}), route('keyup', {})], [false, false])

    // Broadcast paste on macOS with Ctrl+V: repeats and keyup are swallowed too, then ordinary V passes through.
    Object.defineProperty(process, 'platform', { ...platform, value: 'darwin' })
    macShortcuts = true; all = true; toAll = 0; offers = 0; mirrored.length = 0
    assert.equal(route('keydown', { ctrlKey: true }), true)
    assert.deepEqual(
        [route('keydown', { ctrlKey: true, repeat: true }), route('keyup', { ctrlKey: true }), toAll, offers],
        [true, true, 1, 0],
    )
    assert.deepEqual(mirrored, [])
    assert.deepEqual([route('keydown', {}), route('keyup', {})], [false, false])
    assert.deepEqual(mirrored, ['keydown KeyV', 'keyup KeyV'])

    // macOS ⌘V omits keyup while ⌘ is held: the next ordinary V still resets pasteHeld and passes through, repeats included.
    all = false; files = true; offers = 0; mirrored.length = 0
    assert.equal(route('keydown', { metaKey: true }), true)
    assert.deepEqual([route('keydown', {}), route('keydown', { repeat: true }), route('keyup', {})], [false, false, false])
    assert.deepEqual(mirrored, ['keydown KeyV', 'keydown KeyV repeat', 'keyup KeyV'])

    // With no files copied (non-broadcast), Ctrl+V is not taken so its repeats and keyup pass through normally.
    files = false; offers = 0; mirrored.length = 0
    assert.deepEqual(
        [route('keydown', { ctrlKey: true }), route('keydown', { ctrlKey: true, repeat: true }), route('keyup', { ctrlKey: true }), offers],
        [false, false, false, 1],
    )
    assert.deepEqual(mirrored, ['keydown KeyV', 'keydown KeyV repeat', 'keyup KeyV'])
})
