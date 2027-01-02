// Clipboard sharing in the desktop service (src/desktop.service.ts) and where a remote desktop tab's desktop comes from
// (src/targets.ts), with Tabby's modules stubbed: open desktops narrow when the setting changes without the plugin
// changing it, nothing more goes to a desktop the settings keep it from (nor to one that isn't showing, for paste and
// typing into all, nor to one behind a pane maximized over it), a desktop opened more narrowly while it is open narrows,
// its reconnects included and when it is shown again after its server ended it, a remote desktop tab connects with its
// profile as saved now (a reconnect at a new size too), and an .rdp import leaves the clipboard to the profile's defaults
// unless the file turns it off, also for a profile there already is. The service's own methods run on a stand-in config;
// nothing connects. Runs against the built plugin: npm run build && npm run test:unit
import { test } from 'node:test'
import assert from 'node:assert/strict'
import Module, { createRequire } from 'node:module'
import { EventEmitter } from 'node:events'
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { FakeElement, installDocument } from './support/dom.js'

const require = createRequire(import.meta.url)

/** Electron's clipboard, as FileTransfer reads files copied here from it (Finder's, Files' formats). */
const copied: string[] = []
const electron = {
    clipboard: {
        read: (format: string) => !copied.length ? ''
            : format === 'NSFilenamesPboardType' ? `<plist><array>${copied.map(p => `<string>${p}</string>`).join('')}</array></plist>`
                : format === 'x-special/gnome-copied-files' ? ['copy', ...copied.map(p => pathToFileURL(p).href)].join('\n') : '',
        readBuffer: () => Buffer.alloc(0),
    },
}

// Tabby and Angular, as far as loading the service needs them; and Electron.
const decorator = () => () => undefined
const tabbyCore = new Map<PropertyKey, unknown>()
const stubs: Record<string, unknown> = {
    '@angular/core': { Injectable: decorator, Component: decorator, NgZone: class { }, ViewEncapsulation: {} },
    'tabby-core': new Proxy({}, { get: (_, key) => {
        if (key === '__esModule') return undefined
        if (!tabbyCore.has(key)) tabbyCore.set(key, class { })
        return tabbyCore.get(key)
    } }),
    'tabby-settings': new Proxy({}, { get: (_, key) => key === '__esModule' ? undefined : class { } }),
    'tabby-terminal': new Proxy({}, { get: (_, key) => key === '__esModule' ? undefined : class { } }),
    electron,
}
const load = (Module as any)._load
;(Module as any)._load = function (request: string, ...rest: unknown[]) {
    return request in stubs ? stubs[request] : load.call(this, request, ...rest)
}
const { Subject } = require('rxjs')
const { DesktopSession, RemoteDesktopService } = require('../../dist/desktop.service.js')
const { RemoteTargets } = require('../../dist/targets.js')
const { RDPProfilesService } = require('../../dist/rdpProfile.js')
const { ownClipboard } = require('../../dist/clipboard.js')

const settle = async () => {
    for (let i = 0; i < 5; i++) {
        await new Promise(resolve => setImmediate(resolve))
    }
}

/**
 * Tabby's proxy of a profile (ProfilesService.getConfigProxyForProfile), as far as its options go: what is saved, else
 * its group's default for the type, else the type's (Settings › Profiles › defaults).
 */
function withDefaults (profile: any, groups: any[] = [], typeDefaults: Record<string, unknown> = {}) {
    const group = groups.find(g => g.id === profile.group)?.defaults?.rdp?.options ?? {}
    const options: Record<string, unknown> = {}
    for (const key of new Set([...Object.keys(profile.options ?? {}), ...Object.keys(group), ...Object.keys(typeDefaults)])) {
        Object.defineProperty(options, key, { enumerable: true, get: () => profile.options?.[key] ?? group[key] ?? typeDefaults[key] })
    }
    return { ...profile, options }
}

/** The service on a config of its own (`remoteDesktop` as given), with what else these tests hand it. */
function service (remoteDesktop: Record<string, unknown> = {}, deps: { profiles?: unknown, platform?: unknown } = {}) {
    const changed = new Subject()
    const config: any = {
        store: { remoteDesktop: { desktops: [], accounts: [], ...remoteDesktop }, profiles: [], groups: [] },
        changed$: changed,
        save () { },
    }
    const notified: string[] = []
    const notifications = { notice: (m: string) => notified.push(m), info: (m: string) => notified.push(m), error: (m: string) => notified.push(m) }
    const zone = { run: (f: () => unknown) => f(), runOutsideAngular: (f: () => unknown) => f() }
    const svc = new RemoteDesktopService({ tabs: [] }, {}, notifications, config, zone, deps.profiles ?? {}, {}, {}, deps.platform ?? {})
    return { svc, config, changed, notified }
}

/** An open desktop as the clipboard's checks see it: how its connection was set up, and its own setting if any. */
function desktop (clipboard: string, own?: string) {
    return {
        state: 'connected', viewOnly: false, visible: false, key: 'rdp#10.0.0.5:3389', log: [] as string[], clipboard, clipboardCap: 'both',
        spec: { id: '10.0.0.5:3389', name: 'Win', ...own ? { clipboard: own } : {} },
        stops: 0,
        clearClipboardToast () { },
        stopSending () { this.stops++ },
    }
}

test('open desktops that follow the setting narrow when it changes in another window, the config file or by sync', () => {
    const { svc, config, changed } = service({ clipboard: 'both' })
    const follows = desktop('both')
    const own = desktop('both', 'both')
    svc.sessions.set({}, follows)
    svc.sessions.set({}, own)
    // Saved in another window: Tabby loads it and says it changed, and that is all.
    config.store.remoteDesktop.clipboard = 'fromRemote'
    changed.next()
    assert.deepEqual([follows.clipboard, follows.stops], ['fromRemote', 1])
    assert.match(follows.log.join('\n'), /clipboard: only from the remote desktop from now on/)
    // One with a setting of its own keeps it.
    assert.deepEqual([own.clipboard, own.stops], ['both', 0])
    // Settings › Config file, or a load from elsewhere, puts a new store in place.
    config.store = { ...config.store, remoteDesktop: { ...config.store.remoteDesktop, clipboard: 'off' } }
    changed.next()
    assert.equal(follows.clipboard, 'off')
    // Widening waits for the next connection.
    config.store.remoteDesktop.clipboard = 'both'
    changed.next()
    assert.equal(follows.clipboard, 'off')
})

test('a paste of files ending starts the reading of this computer\'s clipboard again only while the settings let it go', async () => {
    const { svc, config } = service({ clipboard: 'both' })
    // The component, put in the layer, says it is ready and hands over its API; the provider is IronRDP's, stubbed.
    let ready: (event: unknown) => void = () => { }
    const element = { setAttribute () { }, addEventListener: (_: string, handler: (event: unknown) => void) => { ready = handler } }
    ;(globalThis as any).document = { createElement: () => element }
    const calls: string[] = []
    const ui = {
        enableFileTransfer (provider: any) {
            provider.onUploadStarted = () => calls.push('suppress')
            provider.onUploadFinished = () => calls.push('resume')
        },
        setEnableClipboard () { },
        async setClipboardPaused () { },
    }
    const rdp = { Backend: {}, RdpFileTransferProvider: class { handleFileContentsRequest () { } on () { } dispose () { } } }
    const session: any = {
        ...desktop('off'),
        // Not closed while it connects (run() stops waiting for the component once it is).
        disposed: new Promise<void>(() => { }),
        host: { replaceChildren: () => ready({ detail: { irgUserInteraction: ui } }) },
        pauseClipboard () { calls.push('pauseClipboard') },
        // The connection stops here, once the clipboard is set up.
        overlay: { addEventListener () { }, removeEventListener () { }, classList: { remove () { } }, getBoundingClientRect () { throw new Error('stopped here') } },
        files: null,
    }
    // The pane's desktop, as a connecting one is: run() stops for one closed (or replaced) meanwhile.
    const pane = {}
    svc.sessions.set(pane, session)
    const outcome = await svc.run(pane, { key: 'rdp', label: 'Win' }, session.spec, session, rdp, { credentials: { username: 'u', password: 'p' } })
    assert.equal(outcome.error, 'stopped here')
    assert.equal(session.clipboard, 'both')
    // Paused, or not, for view only once it is set up.
    assert.deepEqual(calls.splice(0), ['pauseClipboard'])
    session.files.provider.onUploadFinished()
    assert.deepEqual(calls, ['resume'])
    // The setting narrows elsewhere, and a paste of files ends before Tabby says so: the reading stays stopped.
    config.store.remoteDesktop.clipboard = 'fromRemote'
    session.files.provider.onUploadFinished()
    assert.deepEqual(calls, ['resume'])
})

test('the connected desktop guards clipboard recovery and leaves a new file offer in place after retry', async t => {
    const { svc, config } = service({ clipboard: 'both' })
    const { body, restore } = installDocument()
    const pane = {}
    const spec = desktop('both').spec
    const session = new DesktopSession(body, 'desktop', spec)
    t.after(() => {
        try { session.endConnection(false) } finally { restore() }
    })
    svc.sessions.set(pane, session)

    let pending = true
    let remoteCopied = () => { }
    let finishWrite!: () => void
    const write = new Promise<void>(resolve => { finishWrite = resolve })
    let writes = 0
    let keepNewer = false
    const ui = {
        enableFileTransfer (provider: any) {
            provider.onUploadStarted = () => { }
            provider.onUploadFinished = () => { }
        },
        setEnableClipboard () { },
        async setClipboardPaused () { },
        shutdown () { },
        onClipboardRemoteUpdateCallback (callback: () => void) { remoteCopied = callback },
        hasRemoteClipboardData: () => pending,
        async saveRemoteClipboardData () {
            writes++
            await write
            pending = keepNewer
        },
    }
    let ready = () => { }
    const element = Object.assign(new FakeElement('iron-remote-desktop'), {
        setAttribute () { },
        addEventListener (name: string, handler: (event: unknown) => void) {
            assert.equal(name, 'ready')
            ready = () => handler({ detail: { irgUserInteraction: ui } })
        },
    })
    const create = document.createElement.bind(document)
    ;(globalThis as any).document.createElement = (tag: string) => tag === 'iron-remote-desktop' ? element : create(tag)
    const replace = session.host.replaceChildren.bind(session.host)
    session.host.replaceChildren = (...children: FakeElement[]) => {
        replace(...children)
        if (children.includes(element)) { ready() }
    }
    session.overlay.getBoundingClientRect = () => { throw new Error('stopped after clipboard setup') }
    const rdp = {
        Backend: {},
        RdpFileTransferProvider: class extends EventEmitter {
            handleFileContentsRequest () { }
            dispose () { this.removeAllListeners() }
        },
    }
    // Run the real connection setup and stop before sizing or connecting to a server.
    const controller = new AbortController()
    const outcome = await svc.runConnection(pane, { key: 'rdp', label: 'Win' }, spec, session, rdp,
        { credentials: { username: 'u', password: 'p' } }, controller.signal, () => { })
    assert.equal(outcome.error, 'stopped after clipboard setup')
    session.state = 'connected'

    remoteCopied()
    const copy = svc.pendingClipboardCopy(pane)
    assert.ok(copy)
    const button = (label: string) => (session.overlay as FakeElement).querySelectorAll('button').find(el => el.textContent === label)
    assert.ok(button('Copy from remote desktop'))
    session.setViewOnly(true)
    assert.equal(button('Copy from remote desktop'), undefined)
    assert.equal(svc.pendingClipboardCopy(pane), undefined)
    await copy()
    session.setViewOnly(false)
    remoteCopied()
    assert.ok(button('Copy from remote desktop'))
    config.store.remoteDesktop.clipboard = 'off'
    const clipboardBeforeOff = session.clipboard
    svc.applyClipboard(session)
    assert.equal(button('Copy from remote desktop'), undefined)
    assert.equal(svc.pendingClipboardCopy(pane), undefined)
    await copy()
    assert.equal(writes, 0)
    config.store.remoteDesktop.clipboard = 'both'
    session.clipboard = clipboardBeforeOff
    remoteCopied()
    assert.ok(button('Copy from remote desktop'))
    pending = false
    remoteCopied()
    assert.equal(button('Copy from remote desktop'), undefined)
    pending = true
    remoteCopied()
    const retry = copy()
    keepNewer = true
    remoteCopied()
    const newerRetry = button('Copy from remote desktop')
    assert.ok(newerRetry)
    assert.equal(writes, 1)
    session.files.provider.emit('files-available', [{ name: 'example.txt', isDirectory: false }])
    const save = button('Save to Downloads')
    assert.ok(save)
    finishWrite()
    await retry
    assert.equal(button('Save to Downloads'), save)
    assert.equal(button('Copy from remote desktop'), newerRetry)
    keepNewer = false
    await copy()
    assert.equal((session.overlay as FakeElement).querySelector('.trd-clipboard-toast')?.querySelector('.trd-toast-text')?.textContent,
        "Copied to this computer's clipboard.")
    pending = true
    remoteCopied()
    const captured = svc.pendingClipboardCopy(pane)
    assert.ok(captured)
    session.ui = { ...ui }
    await captured()
    assert.equal(writes, 2, 'a callback from a replaced component cannot save')
    session.ui = ui
    controller.abort()
    await captured()
    assert.equal(writes, 2, 'a callback captured before abort cannot save')
    session.endConnection(false)
    assert.equal(session.pendingClipboardCopy, undefined)
    assert.equal(session.clipboardToastTimer, undefined)
    assert.deepEqual(session.overlay.querySelectorAll('.trd-toast'), [])
})

/**
 * run() as far as the clipboard is set up, for a desktop with its own clipboard (`own`, or none) under the setting
 * `setting`, the component stubbed: the mode the connection gets, and what was turned off in the component.
 */
async function setUpFor (setting: string, own?: string): Promise<{ mode: string, calls: string[] }> {
    const { svc } = service({ clipboard: setting })
    let ready: (event: unknown) => void = () => { }
    const element = { setAttribute () { }, addEventListener: (_: string, handler: (event: unknown) => void) => { ready = handler } }
    ;(globalThis as any).document = { createElement: () => element }
    const calls: string[] = []
    const ui = {
        enableFileTransfer (provider: any) {
            provider.onUploadStarted = () => calls.push('suppress')
            provider.onUploadFinished = () => calls.push('resume')
        },
        setEnableClipboard (enable: boolean) { calls.push(`setEnableClipboard(${enable})`) },
        async setClipboardPaused () { },
    }
    const rdp = { Backend: {}, RdpFileTransferProvider: class { handleFileContentsRequest () { } on () { } dispose () { } } }
    const session: any = {
        ...desktop('off', own),
        disposed: new Promise<void>(() => { }),
        host: { replaceChildren: () => ready({ detail: { irgUserInteraction: ui } }) },
        pauseClipboard () { },
        overlay: { addEventListener () { }, removeEventListener () { }, classList: { remove () { } }, getBoundingClientRect () { throw new Error('stopped here') } },
        files: null,
    }
    // The pane's desktop, as a connecting one is: run() stops for one closed (or replaced) meanwhile.
    const pane = {}
    svc.sessions.set(pane, session)
    const outcome = await svc.run(pane, { key: 'rdp', label: 'Win' }, session.spec, session, rdp, { credentials: { username: 'u', password: 'p' } })
    assert.equal(outcome.error, 'stopped here')
    return { mode: session.clipboard, calls }
}

test('a connection is set up with the desktop\'s own clipboard where it has one, in place of the setting', async () => {
    assert.deepEqual(await setUpFor('both', 'off'), { mode: 'off', calls: ['suppress', 'setEnableClipboard(false)'] })
    assert.deepEqual(await setUpFor('both', 'fromRemote'), { mode: 'fromRemote', calls: ['suppress'] })
    assert.deepEqual(await setUpFor('off', 'both'), { mode: 'both', calls: [] })
    // Without one of its own, the setting's.
    assert.deepEqual(await setUpFor('fromRemote'), { mode: 'fromRemote', calls: ['suppress'] })
})

test('a desktop configured twice behind a host is merged against the setting as it is now', () => {
    const { svc, config } = service({ clipboard: 'fromRemote', desktops: [{ via: 'host', host: '127.0.0.1', port: 3389, clipboard: 'both' }] },
        // Tabby's proxy of a profile: the type's default ('') for what the profile doesn't set.
        { profiles: { getConfigProxyForProfile: (p: any) => ({ ...p, options: { clipboard: '', ...p.options } }) } })
    config.store.profiles = [{ id: 'rdp:custom:win:1', type: 'rdp', name: 'Win', options: { host: '127.0.0.1', port: 3389, via: 'ssh:custom:host:1' } }]
    const target = { key: 'alice@host:22', label: 'host', hostname: 'host', profileId: 'ssh:custom:host:1' }
    // The entry says both ways, the profile follows the setting: only from the remote, as the setting is now.
    assert.equal(svc.desktopsOf(target).find((s: any) => s.id === '127.0.0.1:3389').clipboard, 'fromRemote')
    config.store.remoteDesktop.clipboard = 'off'
    assert.equal(svc.desktopsOf(target).find((s: any) => s.id === '127.0.0.1:3389').clipboard, 'off')
})

test('a new RDP profile made from the template follows the clipboard of its type\'s and its group\'s defaults', async () => {
    const [template] = await new RDPProfilesService({}, { store: {} }).getBuiltinProfiles()
    // Tabby's New profile: a copy of the template without its id; the editor then saves only what was changed.
    const { id: _id, isBuiltin: _builtin, isTemplate: _template, ...copy } = JSON.parse(JSON.stringify(template))
    const profile = { ...copy, name: 'Office PC', options: { ...copy.options, host: '10.0.0.5' } }
    assert.ok(!('clipboard' in profile.options), JSON.stringify(profile.options))
    // Default profile settings › Remote desktop (RDP) › Clipboard: Off.
    assert.equal(ownClipboard(withDefaults(profile, [], { clipboard: 'off' }).options.clipboard), 'off')
    // The "Remote desktops" group's (the settings page's New profile… puts it there before the editor opens).
    const groups = [{ id: 'g1', name: 'Remote desktops', defaults: { rdp: { options: { clipboard: 'fromRemote' } } } }]
    assert.equal(ownClipboard(withDefaults({ ...profile, group: 'g1' }, groups).options.clipboard), 'fromRemote')
    // No defaults: none of its own, so the setting's.
    assert.equal(ownClipboard(withDefaults(profile).options.clipboard), undefined)
})

test('view only pauses IronRDP\'s clipboard and ending it resumes it; FreeRDP\'s (no such call) pauses itself', async () => {
    const calls: boolean[] = []
    let failing = false
    const session = Object.assign(Object.create(DesktopSession.prototype), {
        log: [] as string[],
        overlay: new LayerElement(),
        viewOnly: false,
        ui: {
            async setClipboardPaused (paused: boolean) {
                calls.push(paused)
                if (failing) {
                    throw new Error('no session')
                }
            },
        },
    })
    session.setViewOnly(true)
    session.setViewOnly(false)
    assert.deepEqual(calls, [true, false])
    failing = true
    session.setViewOnly(true)
    await new Promise(resolve => setImmediate(resolve))
    assert.ok(session.log.includes('clipboard: not paused for view only: no session'), session.log.join('\n'))
    // A FreeRDP view has no such call: nothing to do here.
    session.ui = { setReadOnly () { } }
    assert.doesNotThrow(() => session.setViewOnly(false))
})

/** An element of the page, as far as a desktop's layer (DesktopSession) uses one. */
class LayerElement {
    className = ''
    innerHTML = ''
    readonly style: Record<string, string> = {}
    private readonly classes = new Set<string>()
    readonly classList = {
        add: (...names: string[]) => names.forEach(name => this.classes.add(name)),
        remove: (...names: string[]) => names.forEach(name => this.classes.delete(name)),
        toggle: (name: string, on = !this.classes.has(name)) => { on ? this.classes.add(name) : this.classes.delete(name) },
        contains: (name: string) => this.classes.has(name),
    }
    private readonly found = new Map<string, LayerElement>()
    querySelector (selector: string): LayerElement {
        if (!this.found.has(selector)) {
            this.found.set(selector, new LayerElement())
        }
        return this.found.get(selector)!
    }
    querySelectorAll (): LayerElement[] { return [] }
    addEventListener (): void { }
    removeEventListener (): void { }
    appendChild (child: LayerElement): LayerElement { return child }
    replaceChildren (): void { }
    contains (): boolean { return false }
    remove (): void { }
    focus (): void { }
    getBoundingClientRect () { return { width: 0, height: 0 } }
}

test('a desktop asked for with a narrower clipboard while it is open elsewhere narrows the open one, its reconnects included', async () => {
    const { svc, config } = service({ clipboard: 'both' })
    const pane = () => ({ element: { nativeElement: new LayerElement() }, destroyed$: new Subject(), focused$: new Subject(), blurred$: new Subject() })
    const open = pane()
    const asking = pane()
    svc.app.tabs.push(open, asking)
    svc.app.selectTab = () => { }
    svc.help = { tipOnce () { }, note () { } }
    ;(globalThis as any).document = { createElement: () => new LayerElement(), activeElement: null, visibilityState: 'visible' }
    ;(globalThis as any).getComputedStyle = () => ({ position: 'relative' })
    // The desktop's connections, as the service starts them (not made here).
    const connected: any[] = []
    svc.connect = (_: unknown, target: unknown, _spec: unknown, session: any) => {
        connected.push(session)
        Object.assign(session, { remote: target, state: 'connected', clipboard: svc.settingsFor(session).clipboard, stops: 0, stopSending () { this.stops++ } })
    }
    const toasts: string[] = []
    let revoked = 0
    const files = { toast: (text: string) => toasts.push(text), revoke: () => revoked++, dispose () { } }
    const target = (spec: object) => ({ key: 'rdp', label: 'Win', direct: { id: '10.0.0.5:3389', name: 'Win', ...spec }, isOpen: () => true })
    await svc.showDesktop(open, undefined, { target: target({}), background: true })
    const first = connected[0]
    first.files = files
    assert.equal(first.clipboard, 'both')
    // Another profile for the same desktop, or an .rdp file's: one desktop per server, so the open one comes forward.
    await svc.showDesktop(asking, undefined, { target: target({ name: 'Win (shared)', clipboard: 'off' }) })
    assert.deepEqual([svc.sessions.has(asking), connected.length], [false, 1])
    assert.deepEqual([first.clipboard, first.stops, revoked], ['off', 1, 1])
    assert.deepEqual(toasts, ['Clipboard sharing with this desktop is now off, as Win (shared) has it, until it is closed. ' +
        'The change applies in full once the desktop reconnects.'])
    // A wider one doesn't widen it, nor does the setting.
    await svc.showDesktop(asking, undefined, { target: target({ name: 'Win' }) })
    config.store.remoteDesktop.clipboard = 'both'
    assert.deepEqual([first.clipboard, svc.settingsFor(first).clipboard, toasts.length], ['off', 'off', 1])
    // The server drops the connection, and the plugin connects again by itself (as it does a second after the drop):
    // the connection made in its place is set up off as well.
    await svc.reopen(open, first.spec, true)
    assert.equal(connected.length, 2)
    const second = connected[1]
    assert.deepEqual([svc.sessions.get(open) === second, second.clipboardCap, second.clipboard], [true, 'off', 'off'])
    // Reconnecting at a new size (the resize setting) keeps to it too.
    const reopened: any[] = []
    svc.showDesktop = async (_: unknown, _id: unknown, options: unknown) => { reopened.push(options) }
    Object.assign(second, { visible: true, remoteSize: { width: 800, height: 600, scale: 100 } })
    second.overlay.getBoundingClientRect = () => ({ width: 1024, height: 768 })
    config.store.remoteDesktop.resize = 'reconnect'
    svc.followPane(open, second)
    assert.equal(reopened[0]?.clipboardCap, 'off')
    svc.disconnect(open)
})

test('a desktop narrowed while it was open keeps to it when it is shown again after its server ended it, and view only too', async () => {
    const { svc } = service({ clipboard: 'both' })
    const pane = () => ({ element: { nativeElement: new LayerElement() }, destroyed$: new Subject(), focused$: new Subject(), blurred$: new Subject() })
    const open = pane()
    const asking = pane()
    svc.app.tabs.push(open, asking)
    svc.app.selectTab = () => { }
    svc.help = { tipOnce () { }, note () { } }
    ;(globalThis as any).document = { createElement: () => new LayerElement(), activeElement: null, visibilityState: 'visible' }
    ;(globalThis as any).getComputedStyle = () => ({ position: 'relative' })
    const connected: any[] = []
    svc.connect = (_: unknown, target: unknown, _spec: unknown, session: any) => {
        connected.push(session)
        Object.assign(session, { remote: target, state: 'connected', clipboard: svc.settingsFor(session).clipboard, stopSending () { } })
    }
    const files = { toast () { }, revoke () { }, dispose () { } }
    const target = (spec: object) => ({ key: 'rdp', label: 'Win', direct: { id: '10.0.0.5:3389', name: 'Win', ...spec }, isOpen: () => true })
    svc.targets = { targetOf: async () => target({}), cached: () => target({}) }
    await svc.showDesktop(open, undefined, { target: target({}), background: true })
    connected[0].files = files
    // Another profile for the same desktop, with the clipboard off: the open one narrows to it.
    await svc.showDesktop(asking, undefined, { target: target({ name: 'Win (shared)', clipboard: 'off' }) })
    assert.deepEqual([connected[0].clipboardCap, connected[0].clipboard], ['off', 'off'])
    // And view only, which keeps what is typed in the pane from going to it.
    svc.setViewOnly(open, true)
    // The server ends the session, as it can whenever it likes: "Remote desktop session ended", with Reconnect. Shown
    // again with the Desktop toggle (or its hotkey), or picked in the menu, it connects anew, still off.
    for (const how of ['the Desktop toggle', 'the menu']) {
        const ended = svc.sessions.get(open)
        svc.afterEnd(open, ended.remote, ended.spec, ended, { connected: true, reason: 'logged off' })
        assert.equal(ended.state, 'ended', how)
        if (how === 'the Desktop toggle') {
            svc.showConsole(open)
            await svc.toggle(open)
        } else {
            await svc.showDesktop(open, ended.spec.id)
        }
        const now = svc.sessions.get(open)
        assert.notEqual(now, ended, how)
        assert.deepEqual([now.clipboardCap, now.clipboard], ['off', 'off'], how)
        assert.equal(now.viewOnly, true, how)
        now.files = files
    }
    svc.disconnect(open)
})

test('a reconnect at a new size in a remote desktop tab connects with its profile as saved, as Reconnect does', async () => {
    const { svc, config, notified } = service({ clipboard: 'both', resize: 'reconnect' })
    const saved: any = { id: 'rdp:custom:win:1', type: 'rdp', name: 'Win', options: { host: '10.0.0.5', port: 3389, clipboard: 'both' } }
    config.store.profiles = [saved]
    svc.targets = new RemoteTargets(config, { getConfigProxyForProfile: (p: any) => withDefaults(p) })
    svc.help = { tipOnce () { }, note () { } }
    ;(globalThis as any).document = { createElement: () => new LayerElement(), activeElement: null, visibilityState: 'visible' }
    ;(globalThis as any).getComputedStyle = () => ({ position: 'relative' })
    const connected: any[] = []
    svc.connect = (_: unknown, target: any, spec: any, session: any) => {
        connected.push({ session, address: spec.id })
        Object.assign(session, { remote: target, state: 'connected', clipboard: svc.settingsFor(session).clipboard, stopSending () { } })
    }
    // The tab holds the profile as Tabby opened it.
    const tab = { profile: { ...saved, options: { ...saved.options } }, element: { nativeElement: new LayerElement() }, destroyed$: new Subject(), focused$: new Subject(), blurred$: new Subject() }
    svc.app.tabs.push(tab)
    await svc.showDesktop(tab)
    const first = connected[0].session
    assert.equal(first.clipboard, 'both')
    // Saved with the clipboard off and another address while the tab is open; then the pane changes size.
    saved.options = { host: '10.0.0.6', port: 3389, clipboard: 'off' }
    Object.assign(first, { remoteSize: { width: 800, height: 600, scale: 100 } })
    first.overlay.getBoundingClientRect = () => ({ width: 1024, height: 768 })
    svc.followPane(tab, first)
    await settle()
    assert.equal(connected.length, 2)
    assert.deepEqual([connected[1].address, connected[1].session.clipboard], ['10.0.0.6:3389', 'off'])
    assert.deepEqual(connected[1].session.initialSize, { width: 1024, height: 768, scale: 100 }, 'resize reconnect keeps the requested layout even if connecting restores a header')
    // Saved to go through an SSH profile: not connected from the tab any more.
    const second = connected[1].session
    saved.options = { host: '127.0.0.1', port: 3389, via: 'ssh:custom:host:1' }
    Object.assign(second, { remoteSize: { width: 800, height: 600, scale: 100 } })
    second.overlay.getBoundingClientRect = () => ({ width: 1024, height: 768 })
    svc.followPane(tab, second)
    await settle()
    assert.equal(connected.length, 2)
    assert.match(notified.at(-1) ?? '', /^Win no longer connects directly: open it from the profile list$/)
    svc.disconnect(tab)
})

test('a reconnect at a new size in an SSH tab connects the same desktop, not the host\'s last used one in another pane', async () => {
    const { svc } = service({ resize: 'reconnect', desktops: [{ via: 'h', host: '10.0.0.5', name: 'Five' }, { via: 'h', host: '10.0.0.6', name: 'Six' }] })
    svc.help = { tipOnce () { }, note () { } }
    ;(globalThis as any).document = { createElement: () => new LayerElement(), activeElement: null, visibilityState: 'visible' }
    ;(globalThis as any).getComputedStyle = () => ({ position: 'relative' })
    const connected: any[] = []
    svc.connect = (_: unknown, target: any, spec: any, session: any) => {
        connected.push({ session, address: spec.id })
        Object.assign(session, { remote: target, state: 'connected', clipboard: svc.settingsFor(session).clipboard, stopSending () { } })
    }
    const target = { key: 'alice@h:22', label: 'h', isOpen: () => true }
    svc.targets = { targetOf: async () => target, cached: () => target }
    const pane = () => ({ profile: { type: 'ssh' }, element: { nativeElement: new LayerElement() }, destroyed$: new Subject(), focused$: new Subject(), blurred$: new Subject() })
    // .5 in one pane of the host's tab, then .6 in another, which makes .6 the host's last used.
    const first = pane()
    const second = pane()
    svc.app.tabs.push(first, second)
    svc.app.selectTab = () => { }
    await svc.showDesktop(first, '10.0.0.5:3389', { target })
    await svc.showDesktop(second, '10.0.0.6:3389', { target })
    const five = connected[0].session
    Object.assign(five, { remoteSize: { width: 800, height: 600, scale: 100 } })
    five.overlay.getBoundingClientRect = () => ({ width: 1024, height: 768 })
    svc.followPane(first, five)
    await settle()
    assert.deepEqual(connected.map(c => c.address), ['10.0.0.5:3389', '10.0.0.6:3389', '10.0.0.5:3389'])
    assert.equal(svc.sessions.get(first)?.spec.id, '10.0.0.5:3389')
    svc.disconnect(first)
    svc.disconnect(second)
})

test('paste to all desktops leaves out a desktop this computer\'s clipboard doesn\'t go to, and sends it nothing', async () => {
    const { svc, config, notified } = service({ clipboard: 'fromRemote' })
    const sent: string[] = []
    const session = {
        ...desktop('both'),
        visible: true,
        ui: { sendClipboardData: async () => { sent.push('clipboard') }, ctrlV: () => sent.push('Ctrl+V') },
        // Shown over the desktop, which is in view.
        files: { pasteClipboardFiles: () => { sent.push('files'); return 'none' }, clipboardAnswered: async () => true, toast: (m: string) => notified.push(m) },
    }
    const pane = {}
    svc.sessions.set(pane, session)
    assert.equal(svc.pasteToAll(pane), 0)
    await settle()
    assert.deepEqual(sent, [])
    assert.deepEqual(notified, ['Not pasted: this desktop doesn\'t take this computer\'s clipboard.'])
    assert.equal(await svc.sendClipboard(session), false)
    assert.deepEqual(sent, [])
    // Where it goes: files looked for, the clipboard sent, then Ctrl+V.
    config.store.remoteDesktop.clipboard = 'both'
    assert.equal(svc.pasteToAll(pane), 1)
    await settle()
    assert.deepEqual(sent, ['files', 'clipboard', 'Ctrl+V'])
})

test('paste to all, with copied files none of which can go: nothing pasted, and the log doesn\'t say the remote refused them', { skip: process.platform === 'win32' }, async t => {
    const { svc } = service({ clipboard: 'both' })
    // FileTransfer itself, over IronRDP's own provider (its WebAssembly initialised), on a stand-in layer.
    const root = fileURLToPath(new URL('../../', import.meta.url))
    const rdp = await import(pathToFileURL(root + 'vendor/iron-remote-desktop-rdp.js').href)
    await rdp.init('ERROR', fs.readFileSync(root + 'vendor/ironrdp_web_bg.wasm'))
    const { FileTransfer } = require('../../dist/fileTransfer.js')
    const element = () => ({ className: '', textContent: '', title: '', append () { }, addEventListener () { }, remove () { } })
    ;(globalThis as any).document = { createElement: element }
    const layer = { addEventListener () { }, removeEventListener () { }, contains: () => false, classList: { add () { }, remove () { }, toggle () { } }, appendChild () { } }
    // A copied folder that holds nothing but a link to outside it, which isn't sent (see entriesFor).
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-paste-all-'))
    t.after(() => fs.rmSync(home, { recursive: true, force: true }))
    fs.mkdirSync(path.join(home, '.ssh'))
    fs.writeFileSync(path.join(home, '.ssh', 'id_ed25519'), 'PRIVATE KEY')
    fs.mkdirSync(path.join(home, 'report'))
    fs.symlinkSync('../.ssh', path.join(home, 'report', 'attachments'))
    copied.splice(0, copied.length, path.join(home, 'report'))
    t.after(() => copied.splice(0))
    const sent: string[] = []
    const session: any = { ...desktop('both'), visible: true, ui: { sendClipboardData: async () => { sent.push('clipboard') }, ctrlV: () => sent.push('Ctrl+V') } }
    session.files = new FileTransfer(rdp, layer, (m: string) => session.log.push(m), () => ({ toRemote: true, fromRemote: true }))
    t.after(() => session.files.dispose())
    session.files.provider.setSession({ invokeExtension () { } })
    const pane = {}
    svc.sessions.set(pane, session)
    assert.equal(svc.pasteToAll(pane), 1)
    await settle()
    // Neither the clipboard nor Ctrl+V: the remote would paste what it had.
    assert.deepEqual(sent, [])
    assert.ok(session.log.includes('files: nothing to send'), session.log.join('\n'))
    assert.deepEqual(session.log.filter((m: string) => /refused/.test(m)), [])
    assert.ok(session.log.includes('paste to all desktops: no Ctrl+V: none of the files copied here could be sent'), session.log.join('\n'))
})

test('paste to all desktops: Ctrl+V goes only where a paste from here is still taken once the remote has the clipboard', async () => {
    const { svc, config } = service({ clipboard: 'both' })
    // Each desktop takes the new clipboard in its own time; meanwhile the setting narrows, one goes view only, and one
    // is hidden behind its console.
    const answers: (() => void)[] = []
    const desktops = ['A', 'B', 'C', 'D'].map(name => {
        const sent: string[] = []
        const session: any = {
            ...desktop('both'),
            visible: true,
            spec: { id: `${name}:3389`, name },
            sent,
            ui: { sendClipboardData: async () => { sent.push('clipboard') }, ctrlV: () => sent.push('Ctrl+V') },
            files: {
                pasteClipboardFiles: () => 'none',
                clipboardAnswered: () => new Promise<boolean>(resolve => answers.push(() => resolve(true))),
            },
        }
        const pane = {}
        svc.sessions.set(pane, session)
        return { pane, session }
    })
    // One pane at a time (no split here): each gets its own paste.
    desktops.forEach(({ pane }) => assert.equal(svc.pasteToAll(pane), 1))
    await settle()
    assert.deepEqual(desktops.map(d => d.session.sent), [['clipboard'], ['clipboard'], ['clipboard'], ['clipboard']])
    config.store.remoteDesktop.clipboard = 'fromRemote'
    desktops[0].session.clipboard = 'fromRemote'  // as applyClipboard narrows it
    desktops[1].session.viewOnly = true
    desktops[2].session.visible = false
    answers.forEach(answer => answer())
    await settle()
    assert.deepEqual(desktops.map(d => d.session.sent), [['clipboard'], ['clipboard'], ['clipboard'], ['clipboard']])
    assert.ok(desktops[0].session.log.some((m: string) => /no Ctrl\+V/.test(m)))
    // The last one: still taking it once the setting is back (as when it reconnects), but closed meanwhile.
    config.store.remoteDesktop.clipboard = 'both'
    const last = desktops[3]
    assert.equal(svc.pasteToAll(last.pane), 1)
    await settle()
    svc.sessions.delete(last.pane)
    answers.at(-1)!()
    await settle()
    assert.deepEqual(last.session.sent, ['clipboard', 'clipboard'])
})

test('paste to all desktops: no Ctrl+V for a desktop whose tab the user has left by the time the remote has the clipboard, though its layer still shows', async () => {
    const { svc } = service({ clipboard: 'both' })
    ;(globalThis as any).document = { createElement: () => new LayerElement(), activeElement: null, visibilityState: 'visible' }
    const answers: (() => void)[] = []
    const sent: string[] = []
    const session: any = {
        ...desktop('both'),
        visible: true,
        ui: { sendClipboardData: async () => { sent.push('clipboard') }, ctrlV: () => sent.push('Ctrl+V') },
        files: { pasteClipboardFiles: () => 'none', clipboardAnswered: () => new Promise<boolean>(resolve => answers.push(() => resolve(true))) },
    }
    const pane = {}
    const other = {}
    svc.app.tabs = [pane, other]
    svc.app.activeTab = pane
    svc.sessions.set(pane, session)
    // In its tab, which stays the one in front: Ctrl+V goes once the remote has the clipboard.
    assert.equal(svc.pasteToAll(pane), 1)
    await settle()
    answers.shift()!()
    await settle()
    assert.deepEqual(sent, ['clipboard', 'Ctrl+V'])
    // The user goes to another tab meanwhile (the layer of a tab in the background still shows): the clipboard went,
    // but Ctrl+V would go to a desktop out of view.
    sent.length = 0
    assert.equal(svc.pasteToAll(pane), 1)
    await settle()
    svc.app.activeTab = other
    answers.shift()!()
    await settle()
    assert.deepEqual(sent, ['clipboard'])
    assert.ok(session.log.some((m: string) => /no Ctrl\+V: the desktop stopped taking a paste from here meanwhile/.test(m)), session.log.join('\n'))
})

test('paste to all and type into all reach only the desktops showing, and the count says as many', async () => {
    const { svc } = service({ clipboard: 'both' })
    // A split tab of three panes, typing into all on. (Tabby's SplitTabComponent is a stand-in here, so the service is
    // told which split the panes are in.)
    const panes = [{}, {}, {}]
    const split = { getAllTabs: () => panes }
    const sent: string[][] = panes.map(() => [])
    panes.forEach((pane, i) => svc.sessions.set(pane, {
        ...desktop('both'),
        visible: i !== 2,
        spec: { id: `${i}:3389`, name: `D${i}` },
        keysDown: new Map(),
        noteKey (type: string, init: any) { type === 'keydown' ? this.keysDown.set(init.code, init) : this.keysDown.delete(init.code) },
        ui: {
            sendClipboardData: async () => { sent[i].push('clipboard') },
            ctrlV: () => sent[i].push('Ctrl+V'),
            sendKeyboardEvent: (event: KeyboardEvent) => sent[i].push(`${event.type} ${event.code}`),
        },
        files: { pasteClipboardFiles: () => 'none', clipboardAnswered: async () => true },
        overlay: { classList: { toggle () { } } },
    }))
    svc.splitOf = () => split
    svc.broadcast.add(split)
    ;(globalThis as any).KeyboardEvent = class { constructor (readonly type: string, init: any) { Object.assign(this, init) } }
    // The third pane shows its console: it isn't counted, and gets neither the paste nor the keys.
    assert.equal(svc.desktopsInTab(panes[0]), 2)
    assert.equal(svc.pasteToAll(panes[0]), 2)
    await settle()
    svc.broadcastKey(panes[0], 'keydown', { code: 'KeyA', key: 'a' })
    svc.broadcastKey(panes[0], 'keyup', { code: 'KeyA', key: 'a' })
    assert.deepEqual(sent, [['clipboard', 'Ctrl+V'], ['clipboard', 'Ctrl+V', 'keydown KeyA', 'keyup KeyA'], []])
    // A key held when a desktop goes out of sight is let go there all the same.
    svc.broadcastKey(panes[0], 'keydown', { code: 'ShiftLeft', key: 'Shift' })
    svc.sessions.get(panes[1]).visible = false
    svc.broadcastKey(panes[0], 'keyup', { code: 'ShiftLeft', key: 'Shift' })
    svc.broadcastKey(panes[0], 'keydown', { code: 'KeyB', key: 'b' })
    assert.deepEqual(sent[1].slice(4), ['keydown ShiftLeft', 'keyup ShiftLeft'])
    // A pane maximized over the others (Tabby's pane-maximize) leaves them nearly transparent behind it: they get
    // neither, and aren't counted.
    svc.sessions.get(panes[1]).visible = true
    sent.forEach(list => list.splice(0))
    ;(split as any).getMaximizedTab = () => panes[0]
    assert.equal(svc.desktopsInTab(panes[0]), 1)
    assert.equal(svc.pasteToAll(panes[0]), 1)
    await settle()
    svc.broadcastKey(panes[0], 'keydown', { code: 'KeyC', key: 'c' })
    assert.deepEqual(sent, [['clipboard', 'Ctrl+V'], [], []])
    // Nor are they in view: a capture starting there brings the note and the window's own microphone.
    assert.equal(svc.inView(panes[1], svc.sessions.get(panes[1])), false)
})

test('a remote desktop tab connects with its profile as saved now, defaults included, not as it was when it opened', async () => {
    const saved: any = { id: 'rdp:custom:win:1', type: 'rdp', name: 'Win', group: 'g1', options: { host: '10.0.0.5', port: 3389 } }
    const groups = [{ id: 'g1', name: 'Office', defaults: { rdp: { options: { clipboard: 'fromRemote' } } } }]
    const config = { store: { profiles: [saved], groups } }
    const targets = new RemoteTargets(config, { getConfigProxyForProfile: (p: any) => withDefaults(p, groups) })
    // The tab holds the profile as Tabby opened it: both ways then.
    const tab = { profile: { id: saved.id, type: 'rdp', name: 'Win', options: { host: '10.0.0.5', port: 3389, clipboard: 'both' } }, element: { nativeElement: {} } }
    assert.equal((await targets.targetOf(tab)).direct.clipboard, 'fromRemote')
    // Edited in the profile editor while the tab is open, which saves new options in place of the old.
    saved.options = { host: '10.0.0.6', port: 3390, clipboard: 'off' }
    const edited = await targets.targetOf(tab)
    assert.deepEqual([edited.direct.id, edited.direct.clipboard, edited.label], ['10.0.0.6:3390', 'off', '10.0.0.6:3390'])
    // Changed to go through an SSH profile: not connected from here, to an address as that host sees it.
    saved.options = { host: '127.0.0.1', port: 3389, via: 'ssh:custom:host:1' }
    assert.equal(await targets.targetOf(tab), null)
    // Quick connect has no saved profile: the tab's own.
    const quick = { profile: { type: 'rdp', name: 'pc.local', options: { host: 'pc.local', port: 3389 } }, element: { nativeElement: {} } }
    assert.equal((await targets.targetOf(quick)).direct.id, 'pc.local:3389')
})

test('Reconnect in a remote desktop tab makes its desktop afresh; over an SSH tab, it keeps the remote it had', async () => {
    const { svc } = service()
    const opened: unknown[] = []
    svc.showDesktop = async (_: unknown, id: string | undefined, options: { target?: unknown }) => { opened.push({ id, target: options.target }) }
    const spec = { id: '10.0.0.5:3389', name: 'Win' }
    const tab = { profile: { type: 'rdp' }, element: { nativeElement: {} } }
    svc.sessions.set(tab, { visible: true, viewOnly: false, remote: { key: 'rdp', label: 'Win', direct: spec }, spec, dispose () { } })
    await svc.reopen(tab, spec)
    const ssh = { profile: { type: 'ssh' }, element: { nativeElement: {} } }
    const remote = { key: 'alice@host:22', label: 'host' }
    svc.sessions.set(ssh, { visible: true, viewOnly: false, remote, spec, dispose () { } })
    await svc.reopen(ssh, spec)
    assert.deepEqual(opened, [{ id: undefined, target: undefined }, { id: spec.id, target: remote }])
})

/** A file as Remote Desktop Connection saves it: UTF-16LE with a byte order mark, CRLF lines. */
const rdpFile = (...lines: string[]) => new Uint8Array(Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(lines.join('\r\n') + '\r\n', 'utf16le')]))

/**
 * Imports a file, answering the question with `answer` (1: Add only, 2: Cancel): what the question said the desktop
 * gets, the profile made, and the clipboard it ends up with once Tabby fills in its defaults.
 */
async function importing (file: Uint8Array, { setting = 'both', groupDefault = '', typeDefault = '', answer = 1, microphone = false } = {}) {
    const groups: any[] = groupDefault ? [{ id: 'g1', name: 'Remote desktops', defaults: { rdp: { options: { clipboard: groupDefault } } } }] : []
    const typeDefaults = typeDefault ? { clipboard: typeDefault } : {}
    const made: any[] = []
    const profiles = {
        getProfileGroups: async () => groups,
        newProfileGroup: async (group: any) => { group.id = 'g2'; groups.push(group) },
        newProfile: async (profile: any) => { made.push(profile) },
        getConfigProxyForProfile: (profile: any) => withDefaults(profile, groups, typeDefaults),
        openNewTabForProfile: async () => null,
    }
    const asked: string[] = []
    const platform = { showMessageBox: async (box: { detail: string }) => { asked.push(box.detail); return { response: answer } } }
    const { svc, notified } = service({ clipboard: setting, microphone }, { profiles, platform })
    await svc.importRdp(file, 'office.rdp')
    const gets = /the desktop gets (.*?)\. Add it only/.exec(asked[0] ?? '')?.[1]
    const profile = made[0]
    const clipboard = profile && (ownClipboard(withDefaults(profile, groups, typeDefaults).options.clipboard) ?? setting)
    return { gets, profile, clipboard, groups, notified }
}

test('an .rdp import: the file can turn the clipboard off; otherwise the profile follows its defaults, as the question says', async () => {
    const plain = rdpFile('full address:s:pc17.corp.example')
    const both = await importing(plain)
    assert.equal(both.gets, 'your clipboard and the folders you share')
    // No clipboard option of its own: not even an empty one, which would hide the defaults.
    assert.ok(!('clipboard' in both.profile.options))
    assert.equal(both.clipboard, 'both')
    // The "Remote desktops" group, where imports go, turns it off for its profiles; or the type's defaults narrow it.
    const grouped = await importing(plain, { groupDefault: 'off' })
    assert.deepEqual([grouped.gets, grouped.profile.group, grouped.clipboard], ['the folders you share', 'g1', 'off'])
    const typed = await importing(plain, { typeDefault: 'fromRemote' })
    assert.deepEqual([typed.gets, typed.clipboard], ['the folders you share and can put things on your clipboard', 'fromRemote'])
    // Else the setting.
    const setting = await importing(plain, { setting: 'off' })
    assert.deepEqual([setting.gets, setting.clipboard], ['the folders you share', 'off'])
    // The file's redirectclipboard:i:0, whatever the defaults.
    const off = await importing(rdpFile('full address:s:pc17.corp.example', 'redirectclipboard:i:0'), { typeDefault: 'both' })
    assert.deepEqual([off.gets, off.profile.options.clipboard, off.clipboard], ['the folders you share (the file turns the clipboard off for it)', 'off', 'off'])
    // Asking doesn't make the group: cancelled, there is none.
    const cancelled = await importing(plain, { answer: 2 })
    assert.deepEqual([cancelled.profile, cancelled.groups], [undefined, []])
})

test('an .rdp import names the microphone where the setting sends it, and doesn\'t call the file\'s ask for it not applied then', async () => {
    const asking = rdpFile('full address:s:pc17.corp.example', 'audiocapturemode:i:1', 'redirectprinters:i:1')
    const on = await importing(asking, { microphone: true })
    assert.equal(on.gets, 'your clipboard, the folders you share and your microphone when it asks for it')
    assert.deepEqual(on.notified.filter(n => /Not applied/.test(n)), ['office.rdp also asks for printer redirection (not supported). Not applied.'])
    const off = await importing(asking)
    assert.equal(off.gets, 'your clipboard and the folders you share')
    assert.deepEqual(off.notified.filter(n => /Not applied/.test(n)),
        ['office.rdp also asks for the microphone (Settings › Remote Desktop › Microphone); printer redirection (not supported). Not applied.'])
    // With the clipboard narrowed, the list still reads.
    const narrowed = await importing(rdpFile('full address:s:pc17.corp.example'), { microphone: true, typeDefault: 'fromRemote' })
    assert.equal(narrowed.gets, 'the folders you share and your microphone when it asks for it, and can put things on your clipboard')
})

/**
 * Imports a file whose desktop has a profile already (`existing`), answering a question with `answer` (0: turn the
 * clipboard off there and open it, 1: open it as it is, 2: cancel): what was asked, what was opened, and the
 * clipboard saved in that profile.
 */
async function reimporting (file: Uint8Array, existing: any, { setting = 'both', answer = 0 } = {}) {
    const opened: any[] = []
    const asked: { message: string, detail: string }[] = []
    const profiles = { getConfigProxyForProfile: (profile: any) => withDefaults(profile), openNewTabForProfile: async (profile: any) => { opened.push(profile) } }
    const platform = { showMessageBox: async (box: { message: string, detail: string }) => { asked.push(box); return { response: answer } } }
    const { svc, config } = service({ clipboard: setting }, { profiles, platform })
    config.store.profiles = [existing]
    const result = await svc.importRdp(file, 'office.rdp')
    return { result, opened, asked, saved: existing.options.clipboard }
}

test('an .rdp file that turns the clipboard off doesn\'t open a profile for its desktop that shares it without asking', async () => {
    const off = rdpFile('full address:s:pc17.corp.example', 'redirectclipboard:i:0')
    const profile = (clipboard?: string) => ({ id: 'rdp:custom:pc17:1', type: 'rdp', name: 'PC17', options: { host: 'pc17.corp.example', port: 3389, ...clipboard ? { clipboard } : {} } })
    // Turned off there, then opened (an open tab of it then narrows: see the test above on desktops opened twice).
    const turned = await reimporting(off, profile())
    assert.equal(turned.asked[0].message, 'Turn the clipboard off for "PC17"?')
    assert.match(turned.asked[0].detail, /^office\.rdp turns the clipboard off for its desktop, and "PC17", already a profile for that desktop, shares it both ways\./)
    assert.deepEqual([turned.saved, turned.opened.length], ['off', 1])
    const fromRemote = await reimporting(off, profile('fromRemote'))
    assert.match(fromRemote.asked[0].detail, /lets that desktop put things on your clipboard/)
    // Opened as it is, by choice; or not at all.
    const kept = await reimporting(off, profile(), { answer: 1 })
    assert.deepEqual([kept.saved, kept.opened.length], [undefined, 1])
    const cancelled = await reimporting(off, profile(), { answer: 2 })
    assert.deepEqual([cancelled.result, cancelled.saved, cancelled.opened.length], [null, undefined, 0])
    // Nothing to ask where it is off already (its own, or the setting's), or where the file doesn't turn it off.
    for (const [file, existing, setting] of [[off, profile('off'), 'both'], [off, profile(), 'off'], [rdpFile('full address:s:pc17.corp.example'), profile(), 'both']] as const) {
        const quiet = await reimporting(file, existing, { setting })
        assert.deepEqual([quiet.asked.length, quiet.opened.length, quiet.saved], [0, 1, existing.options.clipboard])
    }
})

test('FreeRDP text paste-to-all uses the short settling delay, not file acknowledgements', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const { RemoteDesktopService } = require('../../dist/desktop.service.js')
    const service = Object.create(RemoteDesktopService.prototype)
    service.clipboardWaysOf = () => ({ toRemote: true, fromRemote: true })
    let sent = 0, resolved = false
    const result = service.sendClipboard({ client: 'freerdp', log: [],
        files: { clipboardAnswered () { throw new Error('file acknowledgement used for text') } },
        ui: { async sendClipboardData () { sent++ } },
    }).then((ok: boolean) => { resolved = true; return ok })
    await Promise.resolve()
    assert.equal(sent, 1)
    t.mock.timers.tick(299)
    await Promise.resolve()
    assert.equal(resolved, false)
    t.mock.timers.tick(1)
    assert.equal(await result, true)
})

const flushMicrotasks = async () => {
    for (let i = 0; i < 8; i++) {
        await Promise.resolve()
    }
}

/** Loads the bundled IronRDP RDP backend once for paste integration tests. */
let bundledRdpPromise: Promise<any> | null = null
function loadBundledRdp () {
    if (!bundledRdpPromise) {
        bundledRdpPromise = (async () => {
            const root = fileURLToPath(new URL('../../', import.meta.url))
            const rdp = await import(pathToFileURL(root + 'vendor/iron-remote-desktop-rdp.js').href)
            await rdp.init('ERROR', fs.readFileSync(root + 'vendor/ironrdp_web_bg.wasm'))
            return rdp
        })()
    }
    return bundledRdpPromise
}

/** Minimal overlay/document setup for real FileTransfer instances in paste tests. */
function pasteHarness (t: any, rdp: any, options: { freerdp?: boolean, coordinator?: any } = {}) {
    const { FileTransfer } = require('../../dist/fileTransfer.js')
    const { freeRDPFileProvider } = require('../../dist/freerdpFiles.js')
    const prevDoc = (globalThis as any).document
    const element = () => ({ className: '', textContent: '', title: '', append () { }, addEventListener () { }, remove () { } })
    ;(globalThis as any).document = { createElement: element, activeElement: null, visibilityState: 'visible' }
    t.after(() => { (globalThis as any).document = prevDoc })

    const { svc } = service({ clipboard: 'both' })
    const toasts: string[] = []
    const layer = { addEventListener () { }, removeEventListener () { }, contains: () => false, classList: { add () { }, remove () { }, toggle () { } }, appendChild () { } }
    const sent: string[] = []
    const wire: any[] = []
    const session: any = {
        ...desktop('both'),
        client: options.freerdp ? 'freerdp' : 'ironrdp',
        visible: true,
        ui: {
            sendClipboardData: async () => { sent.push('clipboard') },
            ctrlV: () => sent.push('Ctrl+V'),
        },
    }
    const localOffers: number[] = []
    const freerdpPackets: { type: string, data: Buffer }[] = []
    let rdpArg = rdp
    if (options.freerdp) {
        const Provider = freeRDPFileProvider(
            rdp.RdpFileTransferProvider,
            (type: string, data: Buffer) => {
                freerdpPackets.push({ type, data })
                if (type === 'o') { wire.push(data) }
            },
            () => ({ toRemote: true, fromRemote: true }),
            () => localOffers.push(Date.now()),
        )
        rdpArg = { RdpFileTransferProvider: Provider }
    }
    session.files = new FileTransfer(rdpArg, layer, (m: string) => session.log.push(m), () => ({ toRemote: true, fromRemote: true }))
    const origToast = session.files.toast.bind(session.files)
    session.files.toast = (text: string, actions: any[] = [], hideAfter = 6000) => {
        toasts.push(text)
        return origToast(text, actions, hideAfter)
    }
    if (!options.freerdp) {
        session.files.provider.setSession({
            invokeExtension: (ext: any) => {
                wire.push(ext)
            },
        })
    }
    if (options.coordinator) {
        session.files.provider.getFormatListCoordinator = () => options.coordinator
        session.files.provider.getLastFileOffer = () => options.coordinator._lastFileOffer ?? null
        const origSend = session.files.provider.sendInitiateFileCopy.bind(session.files.provider)
        session.files.provider.sendInitiateFileCopy = (files: any[]) => {
            const state = session.files.provider.uploadState
            const offer = options.coordinator.announceFiles(() => origSend(files), state)
            options.coordinator._lastFileOffer = offer
        }
        const origResp = session.files.provider.handleFormatListResponse.bind(session.files.provider)
        session.files.provider.handleFormatListResponse = (ok: boolean) => {
            const answered = options.coordinator.handleFormatListResponse(ok)
            if (!ok && answered && (answered.kind !== 'files' || answered.owner !== session.files.provider.uploadState || answered.alreadySettled)) {
                session.files.provider.emit('format-list-response', ok)
                return
            }
            origResp(ok)
        }
    }
    t.after(() => session.files.dispose())
    const pane = {}
    svc.sessions.set(pane, session)
    const answer = async (ok: boolean) => {
        session.files.provider.handleFormatListResponse(ok)
        await settle()
    }
    return { svc, pane, session, sent, wire, toasts, freerdpPackets, answer }
}

test('outbound file answers are serialized and matched: earlier refusal keeps replacement upload alive and replacements coalesce', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec1-order-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    for (const name of ['a.txt', 'b.txt', 'c.txt']) { fs.writeFileSync(path.join(home, name), name) }
    const copy = (name: string) => copied.splice(0, copied.length, path.join(home, name))

    // A accepted, B refused: B waits on the wire until A is answered, A's acceptance does not paste B, and B's refusal pastes nothing.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        copy('b.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1, 'B waits behind unanswered A on the wire')
        await h.answer(true)
        assert.deepEqual(h.sent, [], 'A acceptance must not paste B')
        assert.equal(h.wire.length, 2, 'B flushes onto the wire once A is answered')
        await h.answer(false)
        assert.deepEqual(h.sent, [], 'B refusal must not paste')
        assert.match(h.session.log.join('\n'), /the remote refused the files/)
    }

    // A refused, B accepted: refusing A must NOT fail B's replacement upload, and B pastes on its own acceptance.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        copy('b.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)
        await h.answer(false)
        assert.equal(h.session.files.provider.isUploadInProgress(), true, 'replacement upload B survives A refusal')
        assert.ok(!h.toasts.some(msg => /rejected the file list/i.test(msg)), h.toasts.join('\n'))
        assert.equal(h.wire.length, 2, 'B flushes onto the wire after A refusal')
        assert.deepEqual(h.sent, [])
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Coalescing A -> B -> C before A is answered: only A and C are sent on the wire.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt'); h.svc.pasteClipboardFiles(h.pane)
        copy('b.txt'); h.svc.pasteClipboardFiles(h.pane)
        copy('c.txt'); h.svc.pasteClipboardFiles(h.pane)
        assert.equal(h.wire.length, 1)
        await h.answer(true)
        assert.equal(h.wire.length, 2)
        assert.deepEqual(h.sent, [])
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }
})

test('timed-out file offer pauses automatic file pastes once until resynchronized, late acceptance never grants a later offer, and text continues', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec1-timeout-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    for (const name of ['a.txt', 'b.txt']) { fs.writeFileSync(path.join(home, name), name) }
    const copy = (name: string) => copied.splice(0, copied.length, path.join(home, name))

    // Someone who never copies files: text pastes continue with zero file-desync notices even when no answer comes.
    {
        const h = pasteHarness(t, rdp)
        copied.splice(0)
        assert.equal(h.session.files.pasteClipboardFiles(), 'none')
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await flushMicrotasks()
        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.deepEqual(h.sent, ['clipboard', 'Ctrl+V'])
        assert.deepEqual(h.toasts, [])
    }

    // Timeout on A: cancels A's paste, notifies once, pauses further automatic file pastes while text continues,
    // late acceptance of A never grants permission to a queued manual drop B, and re-synchronization restores file paste.
    {
        const h = pasteHarness(t, rdp)
        let resumed = 0
        h.session.files.provider.onUploadFinished = () => resumed++

        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)
        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.deepEqual(h.sent, [], 'timed-out file offer must not paste')
        const desyncToasts = h.toasts.filter(msg => /synchroniz/i.test(msg))
        assert.equal(desyncToasts.length, 1, `expected one desync toast, got: ${h.toasts.join(' | ')}`)
        assert.ok(resumed >= 1, 'monitoring resumes after file paste timeout so text monitoring is not blocked')

        // While unsynchronized: automatic file pastes are paused and the user is NOT toasted a second time.
        copy('b.txt')
        assert.equal(h.session.files.pasteClipboardFiles(), 'failed')
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await flushMicrotasks()
        assert.equal(h.wire.length, 1, 'no automatic file announcement while unsynchronized')
        assert.deepEqual(h.sent, [], 'neither Ctrl+V nor text sent when files are paused')
        assert.equal(h.toasts.filter(msg => /synchroniz/i.test(msg)).length, 1, 'user told only once')

        // Pasting text continues while automatic file pastes are paused.
        copied.splice(0)
        assert.equal(h.session.files.pasteClipboardFiles(), 'none')
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await flushMicrotasks()
        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.deepEqual(h.sent, ['clipboard', 'Ctrl+V'])

        // Late acceptance for A and text drains outstanding offers without pasting A, and re-synchronizes the channel.
        h.sent.length = 0
        h.session.files.provider.handleFormatListResponse(true) // A
        h.session.files.provider.handleFormatListResponse(true) // text
        await flushMicrotasks()
        assert.deepEqual(h.sent, [])

        // Now synchronized again: automatic file paste resumes.
        copy('b.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 2)
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Timeout on A, followed by a manual send B while A's slot is still reserved: A's late acceptance MUST NOT accept B.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        h.svc.pasteClipboardFiles(h.pane)
        t.mock.timers.tick(3000)
        await flushMicrotasks()

        // Manual drop B queues behind A's reserved wire slot.
        h.session.files.send([new File(['b'], 'b.txt')])
        let bResult: boolean | null = null
        h.session.files.offerAnswered(3000).then((ok: boolean) => { bResult = ok })
        assert.equal(h.wire.length, 1)

        // Late acceptance of A drains A and flushes B, without resolving B as accepted.
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.equal(bResult, null, 'late acceptance of A must not grant permission to B')
        assert.equal(h.wire.length, 2)

        // B's own refusal rejects B.
        h.session.files.provider.handleFormatListResponse(false)
        await flushMicrotasks()
        assert.equal(bResult, false)
    }
})

test('overlapping files and text correlate answers, failed clipboard reads leave no queue entry, drops and picks register, and component announcements serialize ahead of files', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec1-overlap-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    fs.writeFileSync(path.join(home, 'a.txt'), 'a')
    const copy = (name: string) => copied.splice(0, copied.length, path.join(home, name))

    // Failed clipboard read creates no queue entry: a following file paste goes straight to wire and succeeds on its first answer.
    {
        const h = pasteHarness(t, rdp)
        h.session.ui.sendClipboardData = async () => { throw new Error('clipboard empty') }
        copied.splice(0)
        assert.equal(await h.svc.sendClipboard(h.session), true)
        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1, 'failed text read left no queue entry ahead of files')
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Overlapping files then manual text: files answer does not resolve text; text waits for its own answer.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        h.svc.pasteClipboardFiles(h.pane)
        copied.splice(0)
        h.svc.pasteToAll(h.pane)
        await settle()
        assert.deepEqual(h.sent, ['clipboard'])
        // First answer belongs to files (superseded); text must NOT paste yet.
        await h.answer(false)
        assert.deepEqual(h.sent, ['clipboard'])
        // Second answer belongs to text.
        await h.answer(true)
        assert.deepEqual(h.sent, ['clipboard', 'Ctrl+V'])
    }

    // Drops and picked files register actual announcements so a following paste waits for their answer.
    {
        const h = pasteHarness(t, rdp)
        h.session.files.provider.showFilePicker = async () => [new File(['p'], 'picked.txt')]
        await h.session.files.pickAndSend()
        assert.equal(h.wire.length, 1)
        copy('a.txt')
        h.svc.pasteClipboardFiles(h.pane)
        assert.equal(h.wire.length, 1, 'paste waits behind unanswered picked-file announcement')
        await h.answer(true)
        assert.equal(h.wire.length, 2)
        assert.deepEqual(h.sent, [])
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Focused component automatic/empty announcement preceding files through a shared coordinator.
    {
        let seq = 0
        const outstanding: any[] = []
        let queued: any = null
        const syncListeners = new Set<() => void>()
        const annListeners = new Set<(kind: string, id: number) => void>()
        const sharedCoordinator: any = {
            isSynchronized: () => true,
            onSynchronized: (fn: () => void) => { syncListeners.add(fn); return () => syncListeners.delete(fn) },
            onAnnouncement: (fn: (k: string, id: number) => void) => { annListeners.add(fn); return () => annListeners.delete(fn) },
            takeLastManualClipboardOffer: () => null,
            announceClipboard () {
                const entry = { id: ++seq, kind: 'clipboard', settled: false }
                outstanding.push(entry)
                annListeners.forEach(fn => fn('clipboard', entry.id))
            },
            announceFiles (send: () => void, owner?: unknown) {
                let resolve!: (o: string) => void
                const answered = new Promise<string>(r => { resolve = r })
                const entry: any = { id: ++seq, kind: 'files', owner, send, answered, resolve, settled: false }
                annListeners.forEach(fn => fn('files', entry.id))
                if (outstanding.length === 0) { outstanding.push(entry); send() } else { queued = entry }
                return { id: entry.id, kind: 'files', answered, markTimedOut () {}, cancelIfUnsent () { if (queued === entry) queued = null } }
            },
            handleFormatListResponse (ok: boolean) {
                const answered = outstanding.shift()
                if (!answered) return null
                const alreadySettled = answered.settled
                answered.settled = true
                answered.resolve?.(ok ? 'accepted' : 'refused')
                if (outstanding.length === 0 && queued) {
                    const next = queued; queued = null
                    outstanding.push(next); next.send()
                }
                return { id: answered.id, kind: answered.kind, owner: answered.owner, alreadySettled }
            },
        }
        const h = pasteHarness(t, rdp, { coordinator: sharedCoordinator })
        // Focused component sends automatic text/empty announcement before files.
        sharedCoordinator.announceClipboard()
        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 0, 'files wait behind focused component announcement')
        // Refusal of the automatic announcement must neither fail nor resolve the file paste.
        await h.answer(false)
        assert.equal(h.session.files.provider.isUploadInProgress(), true)
        assert.equal(h.wire.length, 1, 'files flushed once preceding announcement is answered')
        assert.deepEqual(h.sent, [])
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }
})

test('FreeRDP cancels superseded file waits immediately, acts only on the latest generation, and pauses automatic file pastes on timeout until resynchronized', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { numbers } = require('../../dist/freerdp.js')
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec1-freerdp-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    for (const name of ['a.txt', 'b.txt']) { fs.writeFileSync(path.join(home, name), name) }
    const copy = (name: string) => copied.splice(0, copied.length, path.join(home, name))

    const h = pasteHarness(t, rdp, { freerdp: true })
    copy('a.txt')
    assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
    copy('b.txt')
    assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
    assert.equal(h.wire.length, 2, 'FreeRDP hands both generations to its helper')
    // Generation 1 answer is filtered by freeRDPFileProvider and must not paste B.
    h.session.files.provider.receive('a', Buffer.concat([numbers(1), Buffer.from([1])]))
    await settle()
    assert.deepEqual(h.sent, [])
    // Generation 2 answer pastes B once.
    h.session.files.provider.receive('a', Buffer.concat([numbers(2), Buffer.from([1])]))
    await settle()
    assert.deepEqual(h.sent, ['Ctrl+V'])
    assert.match(h.session.log.join('\n'), /another clipboard offer replaced this one/)

    // FreeRDP timeout: pauses automatic file pastes (told once), releases filesBlockingText() so text polling resumes,
    // and re-synchronizes once a later response arrives.
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const h2 = pasteHarness(t, rdp, { freerdp: true })
    copy('a.txt')
    assert.equal(h2.svc.pasteClipboardFiles(h2.pane), true)
    assert.equal(h2.session.files.filesBlockingText(), true)
    t.mock.timers.tick(3000)
    await flushMicrotasks()
    assert.deepEqual(h2.sent, [])
    assert.equal(h2.session.files.filesBlockingText(), false, 'text polling resumes after FreeRDP file timeout')
    assert.equal(h2.toasts.filter(msg => /synchroniz/i.test(msg)).length, 1)
    copy('b.txt')
    assert.equal(h2.session.files.pasteClipboardFiles(), 'failed')
    assert.equal(h2.toasts.filter(msg => /synchroniz/i.test(msg)).length, 1)
    // A later response re-synchronizes FreeRDP so automatic file pastes resume.
    h2.session.files.provider.receive('a', Buffer.concat([numbers(1), Buffer.from([1])]))
    await flushMicrotasks()
    assert.deepEqual(h2.sent, [])
    assert.equal(h2.svc.pasteClipboardFiles(h2.pane), true)
    h2.session.files.provider.receive('a', Buffer.concat([numbers(2), Buffer.from([1])]))
    await flushMicrotasks()
    assert.deepEqual(h2.sent, ['Ctrl+V'])
})

test('failed file offers (FreeRDP 4 GiB limit, synchronous throw, or earlier upload failing after a replacement starts) leave no queue entry and never paste', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { numbers } = require('../../dist/freerdp.js')
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec2-failed-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    const okFile = path.join(home, 'ok.bin')
    const maxFile = path.join(home, 'max.bin')
    const tooBigFile = path.join(home, 'toobig.bin')
    fs.writeFileSync(okFile, 'ok')
    // Sparse files so 4 GiB-1 and 4 GiB take zero disk blocks while exercising real entriesFor + encodeFileList.
    for (const [filePath, size] of [[maxFile, 0xffffffff], [tooBigFile, 0x1_0000_0000]] as const) {
        const fd = fs.openSync(filePath, 'w')
        try { fs.ftruncateSync(fd, size) } finally { fs.closeSync(fd) }
    }

    // 4 GiB - 1 byte: succeeds and pastes on acceptance.
    {
        const h = pasteHarness(t, rdp, { freerdp: true })
        copied.splice(0, copied.length, maxFile)
        assert.equal(h.session.files.pasteClipboardFiles(), 'offered')
        assert.equal(h.wire.length, 1)
        const wait = h.session.files.offerAnswered(3000)
        h.session.files.provider.receive('a', Buffer.concat([numbers(1), Buffer.from([1])]))
        assert.equal(await wait, true)
    }

    // Exactly 4 GiB: encodeFileList throws inside RdpFileTransferProvider.uploadFiles -> consumed ('failed'),
    // zero announcements, zero pastes even after 3 seconds, zero broadcast text, and no queue entry left behind.
    {
        const h = pasteHarness(t, rdp, { freerdp: true })
        copied.splice(0, copied.length, tooBigFile)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true, 'focused paste consumes the failed 4 GiB offer')
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        assert.equal(h.wire.length, 0, '4 GiB file produces zero announcements')
        t.mock.timers.tick(3500)
        await flushMicrotasks()
        assert.deepEqual(h.sent, [], '4 GiB file produces zero pastes and zero text sends after 3s')

        // A valid file afterwards starts cleanly with no stale queue entry ahead of it.
        copied.splice(0, copied.length, okFile)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)
        h.session.files.provider.receive('a', Buffer.concat([numbers(1), Buffer.from([1])]))
        await flushMicrotasks()
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Synchronous throw directly from provider.uploadFiles: consumed, no queue entry, no paste.
    {
        const h = pasteHarness(t, rdp)
        const origUpload = h.session.files.provider.uploadFiles.bind(h.session.files.provider)
        let shouldThrow = true
        h.session.files.provider.uploadFiles = (entries: any[]) => {
            if (shouldThrow) throw new Error('sync upload failure')
            return origUpload(entries)
        }
        copied.splice(0, copied.length, okFile)
        assert.equal(h.session.files.pasteClipboardFiles(), 'failed')
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        t.mock.timers.tick(3500)
        await flushMicrotasks()
        assert.deepEqual(h.sent, [])
        shouldThrow = false
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Offer A failing asynchronously after offer B starts must NOT cancel B.
    {
        const h = pasteHarness(t, rdp)
        let rejectA!: (err: Error) => void
        const origUpload = h.session.files.provider.uploadFiles.bind(h.session.files.provider)
        let calls = 0
        h.session.files.provider.uploadFiles = (entries: any[]) => {
            calls++
            const handle = origUpload(entries)
            if (calls === 1) {
                return { transferIds: handle.transferIds, completion: new Promise<void>((_, reject) => { rejectA = reject }) }
            }
            return handle
        }
        copied.splice(0, copied.length, okFile)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        copied.splice(0, copied.length, maxFile)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        // A's completion rejects after B has started.
        rejectA(new Error('late A failure'))
        await flushMicrotasks()
        // Answer A, then answer B -> B must still paste!
        h.session.files.provider.handleFormatListResponse(true)
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }
})

test('mapped Command routed through DesktopKeyboard preserves held left or right Ctrl on focused and broadcast FreeRDP views independently', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { DesktopKeyboard } = require('../../dist/keyboard.js')
    const { FreeRDPView } = require('../../dist/freerdpView.js')
    const { FileTransfer } = require('../../dist/fileTransfer.js')
    const page = installDocument()
    t.after(page.restore)
    const prevPlatform = Object.getOwnPropertyDescriptor(process, 'platform')
    Object.defineProperty(process, 'platform', { configurable: true, value: 'darwin' })
    t.after(() => { if (prevPlatform) Object.defineProperty(process, 'platform', prevPlatform) })

    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec3-cmd-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    fs.writeFileSync(path.join(home, 'a.txt'), 'a')
    copied.splice(0, copied.length, path.join(home, 'a.txt'))

    const { svc } = service({ clipboard: 'both', macShortcuts: true })
    const makePane = (name: string) => {
        const hostEl = new FakeElement()
        const desktopEl = hostEl.appendChild(new FakeElement('div'))
        desktopEl.classList.add('trd-freerdp')
        const packets: number[][] = []
        const view = Object.create(FreeRDPView.prototype)
        Object.assign(view, {
            element: desktopEl, visible: true, readOnly: false, buttons: 0, pointerId: null, pointerPosition: { x: 0, y: 0 },
            unicode: true, pressed: new Map(),
            native: { send: (type: string, data: Buffer) => {
                if (type === 'K') packets.push([data.readUInt32BE(0), data.readUInt32BE(4), data.readUInt32BE(8)])
            } },
        })
        const pane = { profile: { type: 'rdp' }, element: { nativeElement: hostEl } }
        const layer = { addEventListener () { }, removeEventListener () { }, contains: () => false, classList: { add () { }, remove () { }, toggle () { } }, appendChild () { } }
        const session: any = {
            ...desktop('both'), spec: { id: `${name}:3389`, name }, visible: true, ui: view, keysDown: new Map(),
            noteKey (type: string, init: any) { type === 'keydown' ? this.keysDown.set(init.code, init) : this.keysDown.delete(init.code) },
        }
        session.files = new FileTransfer(rdp, layer, (m: string) => session.log.push(m), () => ({ toRemote: true, fromRemote: true }))
        session.files.provider.setSession({ invokeExtension () { } })
        t.after(() => session.files.dispose())
        svc.sessions.set(pane, session)
        return { pane, desktopEl, session, view, packets }
    }

    const focused = makePane('Focused')
    const broadcast = makePane('Broadcast')
    const { SplitTabComponent } = require('tabby-core')
    const split = Object.assign(new SplitTabComponent(), {
        getAllTabs: () => [focused.pane, broadcast.pane],
        getFocusedTab: () => focused.pane,
    })
    svc.splitOf = () => split
    svc.broadcast.add(split)
    svc.app.tabs = [split]
    svc.app.activeTab = split

    const keyboard = new DesktopKeyboard(svc.app, {}, svc, { runOutsideAngular: (f: () => void) => f() })
    focused.desktopEl.focus()

    const prevWindow = (globalThis as any).window
    const prevKeyEvent = (globalThis as any).KeyboardEvent
    t.after(() => { (globalThis as any).window = prevWindow; (globalThis as any).KeyboardEvent = prevKeyEvent })
    ;(globalThis as any).KeyboardEvent = class {
        defaultPrevented = false
        stopped = false
        constructor (readonly type: string, init: Record<string, unknown> = {}) { Object.assign(this, init) }
        preventDefault () { this.defaultPrevented = true }
        stopImmediatePropagation () { this.stopped = true }
    }
    ;(globalThis as any).window = {
        dispatchEvent (event: any) {
            if ((keyboard as any).copies.has(event)) { focused.view.sendKeyboardEvent(event) }
            return true
        },
    }

    // Forwarded window events go to the focused FreeRDPView listener (mirroring FreeRDPView's window listener).
    const dispatch = (type: string, init: KeyboardEventInit) => {
        const event = new KeyboardEvent(type, { ...init, cancelable: true })
        ;(keyboard as any).route(event)
        if (!event.defaultPrevented) { focused.view.sendKeyboardEvent(event) }
    }

    for (const [metaCode, ctrlScan] of [['MetaLeft', 0x1d], ['MetaRight', 0x11d]] as const) {
        focused.packets.length = 0
        broadcast.packets.length = 0
        dispatch('keydown', { code: metaCode, key: 'Meta', metaKey: true })
        dispatch('keydown', { code: 'KeyV', key: 'v', metaKey: true })
        focused.session.files.provider.handleFormatListResponse(true)
        broadcast.session.files.provider.handleFormatListResponse(true)
        await settle()
        // Follow with Cmd+A (mapped to Ctrl+A), release Cmd, then plain A.
        dispatch('keydown', { code: 'KeyA', key: 'a', metaKey: true })
        dispatch('keyup', { code: metaCode, key: 'Meta', metaKey: false })
        dispatch('keydown', { code: 'KeyA', key: 'a' })
        dispatch('keyup', { code: 'KeyA', key: 'a' })

        const expected = [
            [0, ctrlScan, 0],
            [0, 0x2f, 0], [0x8000, 0x2f, 0],
            [0, 0x1e, 0], [0x8000, 0x1e, 0],
            [0x8000, ctrlScan, 0],
            [0, 0, 0x61], [0x8000, 0, 0x61],
        ]
        assert.deepEqual(focused.packets, expected, `focused ${metaCode}`)
        assert.deepEqual(broadcast.packets, expected, `broadcast ${metaCode}`)

        // Reset activePaste by revoking before next iteration.
        focused.session.files.revoke()
        broadcast.session.files.revoke()
    }

    // Independent modifier state: focused recipient blurs (releasing Ctrl), while broadcast recipient keeps Right Ctrl held.
    focused.packets.length = 0
    broadcast.packets.length = 0
    dispatch('keydown', { code: 'MetaRight', key: 'Meta', metaKey: true })
    focused.view.releaseInput()
    focused.packets.length = 0
    broadcast.packets.length = 0
    dispatch('keydown', { code: 'KeyV', key: 'v', metaKey: true })
    focused.session.files.provider.handleFormatListResponse(true)
    broadcast.session.files.provider.handleFormatListResponse(true)
    await settle()
    assert.deepEqual(focused.packets, [[0, 0x1d, 0], [0, 0x2f, 0], [0x8000, 0x2f, 0], [0x8000, 0x1d, 0]], 'blurred focused gets full chord')
    assert.deepEqual(broadcast.packets, [[0, 0x2f, 0], [0x8000, 0x2f, 0]], 'broadcast keeps Right Ctrl held')

    // Focused non-broadcast pane: release Command BEFORE acceptance -> full chord is sent when accepted.
    svc.broadcast.delete(split)
    focused.session.files.revoke()
    broadcast.session.files.revoke()
    focused.view.releaseInput()
    focused.packets.length = 0
    broadcast.packets.length = 0
    dispatch('keydown', { code: 'MetaLeft', key: 'Meta', metaKey: true })
    dispatch('keydown', { code: 'KeyV', key: 'v', metaKey: true })
    dispatch('keyup', { code: 'MetaLeft', key: 'Meta', metaKey: false })
    focused.session.files.provider.handleFormatListResponse(true)
    await settle()
    assert.deepEqual(focused.packets, [
        [0, 0x1d, 0],
        [0x8000, 0x1d, 0],
        [0, 0x1d, 0], [0, 0x2f, 0], [0x8000, 0x2f, 0], [0x8000, 0x1d, 0],
    ], 'released before acceptance sends full chord on focused non-broadcast pane')
    assert.deepEqual(broadcast.packets, [], 'non-broadcast paste does not touch other pane')

    // macOS with Mac-style shortcuts on: Ctrl+V also offers files, preserves held ControlLeft, swallows held V repeats/keyup, and lets the next ordinary V pass through.
    focused.session.files.revoke()
    focused.view.releaseInput()
    focused.packets.length = 0
    dispatch('keydown', { code: 'ControlLeft', key: 'Control', ctrlKey: true })
    dispatch('keydown', { code: 'KeyV', key: 'v', ctrlKey: true })
    dispatch('keydown', { code: 'KeyV', key: 'v', ctrlKey: true, repeat: true })
    dispatch('keyup', { code: 'KeyV', key: 'v', ctrlKey: true })
    focused.session.files.provider.handleFormatListResponse(true)
    await settle()
    dispatch('keyup', { code: 'ControlLeft', key: 'Control', ctrlKey: false })
    dispatch('keydown', { code: 'KeyV', key: 'v' })
    dispatch('keyup', { code: 'KeyV', key: 'v' })
    assert.deepEqual(focused.packets, [
        [0, 0x1d, 0],
        [0, 0x2f, 0], [0x8000, 0x2f, 0],
        [0x8000, 0x1d, 0],
        [0, 0, 0x76], [0x8000, 0, 0x76],
    ], 'macOS Ctrl+V with Mac-style shortcuts preserves held Ctrl, swallows held V, and passes next ordinary V through')
})

test('broadcasting identical files twice before acceptance and once after sends one offer, two chords and no text, and invalidates on refusal, replacement or reconnection', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { FileTransfer } = require('../../dist/fileTransfer.js')
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-sec4-bcast-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    for (const name of ['a.txt', 'b.txt']) { fs.writeFileSync(path.join(home, name), name) }
    const copy = (name: string) => copied.splice(0, copied.length, path.join(home, name))

    // Broadcast identical files twice before acceptance and once after, before copying finishes:
    // expect 1 announcement, 2 chords, 0 text sends.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        h.svc.pasteToAll(h.pane)
        h.svc.pasteToAll(h.pane)
        assert.equal(h.wire.length, 1, 'second broadcast before acceptance does not re-announce')
        assert.deepEqual(h.sent, [], 'no chord or text before acceptance')
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'], 'first chord sent on acceptance')
        h.svc.pasteToAll(h.pane)
        await settle()
        assert.equal(h.wire.length, 1, 'third broadcast after acceptance does not re-announce')
        assert.deepEqual(h.sent, ['Ctrl+V', 'Ctrl+V'], 'second chord sent immediately without text')
    }

    // Refusal invalidates the offer: 0 chords, 0 text sends, and a later broadcast re-announces instead of reusing acceptance.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        h.svc.pasteToAll(h.pane)
        await h.answer(false)
        assert.deepEqual(h.sent, [])
        h.svc.pasteToAll(h.pane)
        assert.equal(h.wire.length, 2, 'broadcast after refusal re-announces')
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
    }

    // Replacement (different files / drop / revoke) invalidates acceptance: re-pasting the earlier files re-announces them.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        h.svc.pasteToAll(h.pane)
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
        // Withdraw / replace with another file, then go back to a.txt.
        h.session.files.revoke()
        h.svc.pasteToAll(h.pane)
        assert.equal(h.wire.length, 2, 'revoked offer is re-announced instead of treated as accepted')
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V', 'Ctrl+V'])
        // Replace with a dropped file.
        h.session.files.send([new File(['drop'], 'drop.txt')])
        await h.answer(true)
        h.svc.pasteToAll(h.pane)
        assert.equal(h.wire.length, 4, 'replaced offer is re-announced instead of treated as accepted')
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V', 'Ctrl+V', 'Ctrl+V'])
    }

    // Reconnection: DesktopSession survives with a new ui and files instance.
    // An answer from the old connection must NEVER paste onto the new connection, and a new broadcast announces fresh.
    {
        const h = pasteHarness(t, rdp)
        copy('a.txt')
        const oldFiles = h.session.files
        h.svc.pasteToAll(h.pane)
        assert.equal(h.wire.length, 1)

        // Simulate reconnection on the SAME DesktopSession object (new ui and new FileTransfer).
        const newSent: string[] = []
        const newWire: any[] = []
        const layer = { addEventListener () { }, removeEventListener () { }, contains: () => false, classList: { add () { }, remove () { }, toggle () { } }, appendChild () { } }
        h.session.ui = { sendClipboardData: async () => { newSent.push('clipboard') }, ctrlV: () => newSent.push('Ctrl+V') }
        h.session.files = new FileTransfer(rdp, layer, (m: string) => h.session.log.push(m), () => ({ toRemote: true, fromRemote: true }))
        h.session.files.provider.setSession({ invokeExtension: (ext: any) => newWire.push(ext) })
        t.after(() => h.session.files.dispose())

        // Even if the old provider emits acceptance right as/before it is disposed, new ui receives NOTHING.
        oldFiles.provider.handleFormatListResponse(true)
        oldFiles.dispose()
        await settle()
        assert.deepEqual(h.sent, [])
        assert.deepEqual(newSent, [], 'old connection acceptance must not paste into reconnected ui')

        // Broadcasting on the reconnected session announces fresh on the new FileTransfer.
        h.svc.pasteToAll(h.pane)
        assert.equal(newWire.length, 1)
        h.session.files.provider.handleFormatListResponse(true)
        await settle()
        assert.deepEqual(newSent, ['Ctrl+V'])
    }
})

test('focused and broadcast file pastes stay on their desktop without stealing focus, and skip pasting when hidden or switched away', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-paste-193-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    for (const name of ['a.txt', 'b.txt']) { fs.writeFileSync(path.join(home, name), name) }
    const copy = (name: string) => copied.splice(0, copied.length, path.join(home, name))

    const open = () => {
        const h = pasteHarness(t, rdp)
        const other = {}
        const focusActions: string[] = []
        h.svc.app.tabs = [h.pane, other]
        h.svc.app.activeTab = h.pane
        h.svc.app.selectTab = () => { focusActions.push('selectTab') }
        h.svc.takeKeyboard = async () => { focusActions.push('takeKeyboard'); return true }
        h.svc.selectPane = () => { focusActions.push('selectPane') }
        h.session.focusDesktop = () => { focusActions.push('focusDesktop') }
        return { ...h, other, focusActions }
    }

    // Pressed twice before the remote answers (focused and broadcast): offered once, pasted once, no focus or tab change.
    {
        const h = open()
        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await settle()
        assert.equal(h.wire.length, 1, 'offered once before acceptance')
        assert.deepEqual(h.sent, [], 'nothing is pasted before the remote has the files')
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
        assert.deepEqual(h.focusActions, [])
    }

    // Other files copied before the answer: earlier offer is superseded and only the replacement pastes, for focused and broadcast.
    for (const way of ['pasteClipboardFiles', 'pasteToAll'] as const) {
        const h = open()
        copy('a.txt'); h.svc[way](h.pane)
        copy('b.txt'); h.svc[way](h.pane)
        assert.equal(h.wire.length, 1, `${way}: replacement queues behind unanswered offer`)
        await h.answer(true)
        assert.deepEqual(h.sent, [], `${way}: earlier offer acceptance does not paste replacement`)
        assert.equal(h.wire.length, 2, `${way}: replacement flushes after earlier answer`)
        assert.match(h.session.log.join('\n'), /no Ctrl\+V: another clipboard offer replaced this one meanwhile/)
        assert.doesNotMatch(h.session.log.join('\n'), /refused/)
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'], way)
        assert.deepEqual(h.focusActions, [], way)
    }

    // Switched to another tab before acceptance (layer stays visible in background tabs): no paste, no focus steal or tab switch.
    for (const way of ['pasteClipboardFiles', 'pasteToAll'] as const) {
        const h = open()
        copy('a.txt'); h.svc[way](h.pane)
        h.svc.app.activeTab = h.other
        await h.answer(true)
        assert.deepEqual(h.sent, [], `${way}: switched tab must not paste`)
        assert.deepEqual(h.focusActions, [], `${way}: switched tab must not steal focus or switch back`)
        assert.match(h.session.log.join('\n'), /no Ctrl\+V: the desktop stopped taking a paste from here meanwhile/)
    }

    // Desktop pane hidden (console brought to front) before acceptance: no paste, no focus steal or tab switch.
    for (const way of ['pasteClipboardFiles', 'pasteToAll'] as const) {
        const h = open()
        copy('a.txt'); h.svc[way](h.pane)
        h.session.visible = false
        await h.answer(true)
        assert.deepEqual(h.sent, [], `${way}: hidden pane must not paste`)
        assert.deepEqual(h.focusActions, [], `${way}: hidden pane must not steal focus or switch tab`)
        assert.match(h.session.log.join('\n'), /no Ctrl\+V: the desktop stopped taking a paste from here meanwhile/)
    }

    // Window hidden before acceptance: no paste and no focus change.
    {
        const h = open()
        copy('a.txt'); h.svc.pasteClipboardFiles(h.pane)
        ;(globalThis as any).document.visibilityState = 'hidden'
        await h.answer(true)
        assert.deepEqual(h.sent, [])
        assert.deepEqual(h.focusActions, [])
        assert.match(h.session.log.join('\n'), /files copied here: no Ctrl\+V: the desktop stopped taking a paste from here meanwhile/)
    }

    // Already-accepted offer invoked while switched away from the tab: no second paste and no focus steal.
    {
        const h = open()
        copy('a.txt')
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        await h.answer(true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
        h.svc.app.activeTab = h.other
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.deepEqual(h.sent, ['Ctrl+V'])
        assert.deepEqual(h.focusActions, [])
    }

    // Remote refused the offer: no paste of whatever it had before.
    for (const way of ['pasteClipboardFiles', 'pasteToAll'] as const) {
        const h = open()
        copy('a.txt'); h.svc[way](h.pane)
        await h.answer(false)
        assert.deepEqual(h.sent, [], way)
        assert.deepEqual(h.focusActions, [], way)
        assert.match(h.session.log.join('\n'), /the remote refused the files/)
    }
})

test('FreeRDP text broadcast invalidates cached file acceptance so recopying the same files announces fresh descriptors', { skip: process.platform === 'win32' }, async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const rdp = await loadBundledRdp()
    const { numbers } = require('../../dist/freerdp.js')
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-freerdp-text-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    const fileA = path.join(home, 'a.txt')
    fs.writeFileSync(fileA, 'alpha')
    const copy = (...paths: string[]) => copied.splice(0, copied.length, ...paths)

    const h = pasteHarness(t, rdp, { freerdp: true })
    copy(fileA)
    assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
    assert.equal(h.wire.length, 1)
    // Accept file offer F before the remote reads it.
    h.session.files.provider.receive('a', Buffer.concat([numbers(1), Buffer.from([1])]))
    await flushMicrotasks()
    assert.deepEqual(h.sent, ['Ctrl+V'])

    // Broadcast text (which clears file descriptors in the FreeRDP helper).
    h.sent.length = 0
    copy()
    assert.equal(h.svc.pasteToAll(h.pane), 1)
    await flushMicrotasks()
    t.mock.timers.tick(300)
    await flushMicrotasks()
    assert.deepEqual(h.sent, ['clipboard', 'Ctrl+V'])

    // Recopy F and paste again: must announce fresh file descriptors (generation 2), NOT reuse stale 'accepted' and paste text.
    h.sent.length = 0
    copy(fileA)
    assert.equal(h.session.files.pasteClipboardFiles(), 'offered', 'text broadcast must invalidate cached FreeRDP file acceptance')
    assert.equal(h.wire.length, 2, 'recopying F after text broadcast must send fresh file descriptors')
    assert.deepEqual(h.sent, [])
})

test('lost IronRDP drop or picker answer marks the coordinator slot timed out on provider watchdog without stalling text', { skip: process.platform === 'win32' }, async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const rdp = await loadBundledRdp()
    const h = pasteHarness(t, rdp)

    // Drop a file without calling offerAnswered(): no FormatListResponse ever arrives.
    const upload = h.session.files.send([new File(['dropped'], 'drop.txt')])
    assert.ok(upload)
    assert.equal(h.wire.length, 1)
    assert.equal(h.session.files.isSynchronized(), true)

    // Provider's 60s paste-ack watchdog fires.
    t.mock.timers.tick(60_000)
    await flushMicrotasks()
    assert.equal(h.session.files.isSynchronized(), false, 'lost drop answer must mark the coordinator unsynchronized while keeping the wire slot reserved')

    // A late FormatListResponse drains the reserved slot and re-synchronizes the channel.
    h.session.files.provider.handleFormatListResponse(true)
    await flushMicrotasks()
    assert.equal(h.session.files.isSynchronized(), true)

    // A normal unused drop whose FormatListResponse(true) DID arrive stays synchronized after 60s.
    const unused = h.session.files.send([new File(['unused'], 'unused.txt')])
    assert.ok(unused)
    h.session.files.provider.handleFormatListResponse(true)
    t.mock.timers.tick(60_000)
    await flushMicrotasks()
    assert.equal(h.session.files.isSynchronized(), true, 'an already-answered drop must not falsely desynchronize after 60s')
})

test('cached file acceptance is invalidated by remote clipboard text updates and by replacing a local file at the same pathname', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { setUpClipboard } = require('../../dist/clipboard.js')
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-paste-invalidation-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    const doc = path.join(home, 'doc.txt')
    fs.writeFileSync(doc, 'v1')
    copied.splice(0, copied.length, doc)

    // Part A: Replacing a local file at the same pathname (content/size/mtime or atomic rename) must trigger a fresh offer.
    {
        const h = pasteHarness(t, rdp)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        await h.answer(true)
        assert.equal(h.wire.length, 1)
        assert.deepEqual(h.sent, ['Ctrl+V'])

        // Overwrite the file at the same pathname with different content and bumped mtime.
        fs.writeFileSync(doc, 'version-two-updated')
        const bumped = new Date(Date.now() + 5000)
        fs.utimesSync(doc, bumped, bumped)

        assert.equal(h.session.files.pasteClipboardFiles(), 'offered', 'replacing a file at the same pathname must re-announce')
        assert.equal(h.wire.length, 2)
        await h.answer(true)

        // Atomic rename replacement with same byte size (different inode).
        const replacement = path.join(home, 'doc.tmp')
        fs.writeFileSync(replacement, 'VERSION-TWO-UPDATED')
        fs.renameSync(replacement, doc)
        assert.equal(h.session.files.pasteClipboardFiles(), 'offered', 'atomic rename replacement at same pathname must re-announce')
        assert.equal(h.wire.length, 3)
    }

    // Part B: Remote clipboard text copy on an unfocused recipient invalidates cached file acceptance (both recovery callback and shared coordinator).
    {
        const h = pasteHarness(t, rdp)
        let onRemoteUpdate = () => { }
        const ui = {
            enableFileTransfer (provider: any) {
                provider.onUploadStarted = () => { }
                provider.onUploadFinished = () => { }
            },
            setEnableClipboard () { },
            async setClipboardPaused () { },
            onClipboardRemoteUpdateCallback (cb: () => void) { onRemoteUpdate = cb },
            hasRemoteClipboardData: () => true,
        }
        setUpClipboard(ui, h.session.files.provider, 'both', () => true, {
            receiving: () => true,
            toast () { },
            clear () { },
            remoteChanged: () => h.session.files.remoteClipboardChanged?.(),
        } as any)

        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await h.answer(true)
        assert.equal(h.wire.length, 1)
        assert.deepEqual(h.sent, ['Ctrl+V'])

        // Remote app copies text while this recipient is unfocused.
        onRemoteUpdate()

        // Broadcasting the same local files again must re-announce fresh instead of reusing stale 'accepted'.
        h.sent.length = 0
        assert.equal(h.session.files.pasteClipboardFiles(), 'offered', 'remote text copy must invalidate cached file acceptance')
        assert.equal(h.wire.length, 2)
    }

    // Part C: Unfocused split recipient using shared coordinator's onRemoteClipboardChanged hook.
    {
        const remoteListeners = new Set<() => void>()
        let seq = 0
        const outstanding: any[] = []
        const sharedCoordinator: any = {
            isSynchronized: () => true,
            onSynchronized: () => () => { },
            onAnnouncement: () => () => { },
            onRemoteClipboardChanged: (fn: () => void) => { remoteListeners.add(fn); return () => remoteListeners.delete(fn) },
            takeLastManualClipboardOffer: () => null,
            announceFiles (send: () => void, owner?: unknown) {
                let resolve!: (o: string) => void
                const answered = new Promise<string>(r => { resolve = r })
                const entry = { id: ++seq, kind: 'files', owner, answered, resolve, settled: false }
                outstanding.push(entry)
                send()
                return { id: entry.id, kind: 'files', answered, markTimedOut () { }, cancelIfUnsent () { } }
            },
            handleFormatListResponse (ok: boolean) {
                const answered = outstanding.shift()
                if (!answered) return null
                answered.settled = true
                answered.resolve(ok ? 'accepted' : 'refused')
                return { id: answered.id, kind: answered.kind, owner: answered.owner, alreadySettled: false }
            },
        }
        const h = pasteHarness(t, rdp, { coordinator: sharedCoordinator })
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await h.answer(true)
        assert.equal(h.wire.length, 1)
        assert.deepEqual(h.sent, ['Ctrl+V'])

        // Remote text copy arrives on this unfocused split recipient through coordinator notification.
        remoteListeners.forEach(fn => fn())
        assert.equal(h.session.files.pasteClipboardFiles(), 'offered', 'coordinator remote clipboard notification must invalidate cached acceptance')
        assert.equal(h.wire.length, 2)
    }
})

test('narrowing clipboard permission to remote-only drops queued IronRDP text offers before the file reply flushes them', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { setUpClipboard } = require('../../dist/clipboard.js')
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-narrow-text-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    const doc = path.join(home, 'a.txt')
    fs.writeFileSync(doc, 'file-a')

    // Minimal shared coordinator mirroring OutboundFormatListCoordinator's permission guard and cancellation.
    function makeSharedCoordinator () {
        let seq = 0
        const outstanding: any[] = []
        let queued: any = null
        let lastManual: any = null
        let sendAllowed: (() => boolean) | null = null
        const coord: any = {
            isSynchronized: () => true,
            onSynchronized: () => () => { },
            onAnnouncement: () => () => { },
            takeLastManualClipboardOffer () { const o = lastManual; lastManual = null; return o },
            setClipboardSendAllowed (fn: (() => boolean) | null) { sendAllowed = fn },
            cancelQueuedClipboard () {
                if (queued?.kind === 'clipboard') {
                    const dropped = queued
                    queued = null
                    if (lastManual?.id === dropped.id) lastManual = null
                    dropped.resolve('superseded')
                }
            },
            announceClipboard (send: () => Promise<void>, manual = false) {
                if (queued) { const old = queued; queued = null; old.resolve('superseded') }
                for (const pending of outstanding) pending.resolve('superseded')
                let resolve!: (o: string) => void
                const answered = new Promise<string>(r => { resolve = r })
                const entry: any = { id: ++seq, kind: 'clipboard', send, answered, resolve, sent: false, initiallyQueued: false }
                const handle = {
                    id: entry.id, kind: 'clipboard', answered,
                    get queued () { return entry.initiallyQueued },
                    isSent: () => entry.sent,
                    markTimedOut () { }, cancelIfUnsent () { if (queued === entry) { queued = null; resolve('superseded') } },
                }
                if (manual) lastManual = handle
                if (outstanding.some(e => e.kind === 'files')) {
                    entry.initiallyQueued = true
                    queued = entry
                    return Promise.resolve()
                }
                if (sendAllowed && !sendAllowed()) { resolve('superseded'); return Promise.resolve() }
                entry.sent = true
                outstanding.push(entry)
                return send()
            },
            announceFiles (send: () => void, owner?: unknown) {
                let resolve!: (o: string) => void
                const answered = new Promise<string>(r => { resolve = r })
                const entry: any = { id: ++seq, kind: 'files', owner, send, answered, resolve }
                outstanding.push(entry)
                send()
                return { id: entry.id, kind: 'files', answered, markTimedOut () { }, cancelIfUnsent () { } }
            },
            handleFormatListResponse (ok: boolean) {
                const answered = outstanding.shift()
                if (!answered) return null
                answered.resolve(ok ? 'accepted' : 'refused')
                if (outstanding.length === 0 && queued) {
                    const next = queued
                    queued = null
                    if (next.kind === 'clipboard' && sendAllowed && !sendAllowed()) {
                        next.resolve('superseded')
                    } else {
                        next.sent = true
                        outstanding.push(next)
                        void next.send()
                    }
                }
                return { id: answered.id, kind: answered.kind, owner: answered.owner, alreadySettled: false }
            },
        }
        return coord
    }

    // Case A: Narrowing via applyClipboard (stopSending + files.revoke) cancels the queued text offer.
    {
        const coord = makeSharedCoordinator()
        const h = pasteHarness(t, rdp, { coordinator: coord })
        let toRemote = true
        ;(h.session.files as any).ways = () => ({ toRemote, fromRemote: true })
        const ui = {
            enableFileTransfer (provider: any) {
                provider.onUploadStarted = () => { }
                provider.onUploadFinished = () => { }
            },
            setEnableClipboard () { },
            async setClipboardPaused () { },
        }
        const setup = setUpClipboard(ui, h.session.files.provider, 'both', () => toRemote)
        h.session.stopSending = setup.stopSending
        const textWire: string[] = []
        h.session.ui.sendClipboardData = () => coord.announceClipboard(async () => { textWire.push('secret-text') }, true)

        copied.splice(0, copied.length, doc)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)

        // Queue a manual text broadcast behind the unanswered file offer.
        copied.splice(0)
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await flushMicrotasks()
        assert.deepEqual(textWire, [], 'text broadcast must wait behind unanswered file offer')

        // Narrow clipboard sharing to remote-only before the file reply arrives.
        toRemote = false
        h.svc.applyClipboard(h.session, 'fromRemote')
        await h.answer(true)
        await flushMicrotasks()
        assert.deepEqual(textWire, [], 'narrowed clipboard must never flush queued text FormatList to remote')
        assert.deepEqual(h.sent, [], 'narrowed clipboard must not send Ctrl+V')
    }

    // Case B: Even without revoke(), flipping ways().toRemote false blocks dispatch via setClipboardSendAllowed.
    {
        const coord = makeSharedCoordinator()
        const h = pasteHarness(t, rdp, { coordinator: coord })
        let toRemote = true
        ;(h.session.files as any).ways = () => ({ toRemote, fromRemote: true })
        const textWire: string[] = []
        h.session.ui.sendClipboardData = () => coord.announceClipboard(async () => { textWire.push('secret-text-2') }, true)

        copied.splice(0, copied.length, doc)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        copied.splice(0)
        assert.equal(h.svc.pasteToAll(h.pane), 1)
        await flushMicrotasks()

        toRemote = false
        await h.answer(true)
        await flushMicrotasks()
        assert.deepEqual(textWire, [], 'permission guard must block queued text even without explicit revoke')
        assert.deepEqual(h.sent, [])
    }
})

test('remote clipboard offer cancels a still-pending file paste wait so an older reply cannot send Ctrl+V onto remote text', { skip: process.platform === 'win32' }, async t => {
    const rdp = await loadBundledRdp()
    const { numbers } = require('../../dist/freerdp.js')
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-remote-cancel-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    const doc = path.join(home, 'a.txt')
    fs.writeFileSync(doc, 'alpha')
    copied.splice(0, copied.length, doc)

    // IronRDP: remote text FormatList arrives while file paste is still waiting for FormatListResponse.
    {
        const h = pasteHarness(t, rdp)
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)
        // Remote copies text before the older file reply arrives.
        h.session.files.remoteClipboardChanged()
        // Older acceptance arrives afterwards: must NOT send Ctrl+V onto the remote's new text.
        await h.answer(true)
        assert.deepEqual(h.sent, [], 'stale file reply after remote text offer must not fire Ctrl+V')
        // Next file paste must re-announce fresh rather than reusing cached acceptance.
        assert.equal(h.session.files.pasteClipboardFiles(), 'offered')
        assert.equal(h.wire.length, 2)
    }

    // FreeRDP: remote text arrives while file paste is still waiting for helper acknowledgement.
    {
        const h = pasteHarness(t, rdp, { freerdp: true })
        assert.equal(h.svc.pasteClipboardFiles(h.pane), true)
        assert.equal(h.wire.length, 1)
        h.session.files.remoteClipboardChanged()
        h.session.files.provider.receive('a', Buffer.concat([numbers(1), Buffer.from([1])]))
        await settle()
        assert.deepEqual(h.sent, [], 'FreeRDP stale file reply after remote text must not fire Ctrl+V')
    }
})

test('queued IronRDP text broadcast timeout does not send Ctrl+V before deferred send succeeds and settles', { skip: process.platform === 'win32' }, async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const rdp = await loadBundledRdp()
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'trd-queued-text-timeout-'))
    t.after(() => { fs.rmSync(home, { recursive: true, force: true }); copied.splice(0) })
    const doc = path.join(home, 'a.txt')
    fs.writeFileSync(doc, 'alpha')

    function makeQueuedCoordinator () {
        let seq = 0
        const outstanding: any[] = []
        let queued: any = null
        let lastManual: any = null
        return {
            isSynchronized: () => true,
            onSynchronized: () => () => { },
            onAnnouncement: () => () => { },
            takeLastManualClipboardOffer () { const o = lastManual; lastManual = null; return o },
            announceFiles (send: () => void, owner?: unknown) {
                let resolve!: (o: string) => void
                const answered = new Promise<string>(r => { resolve = r })
                const entry: any = { id: ++seq, kind: 'files', owner, send, answered, resolve, timedOut: false }
                outstanding.push(entry)
                send()
                return { id: entry.id, kind: 'files', answered, markTimedOut () { }, cancelIfUnsent () { } }
            },
            announceClipboard (send: () => Promise<void>, manual = false) {
                if (queued) { const old = queued; queued = null; old.resolve('superseded') }
                for (const pending of outstanding) pending.resolve('superseded')
                let resolve!: (o: string) => void
                const answered = new Promise<string>(r => { resolve = r })
                const entry: any = { id: ++seq, kind: 'clipboard', send, answered, resolve, sent: false, initiallyQueued: true, timedOut: false }
                const dispatch = () => {
                    entry.sent = true
                    outstanding.push(entry)
                    Promise.resolve().then(() => entry.send()).catch(() => {
                        const i = outstanding.indexOf(entry)
                        if (i >= 0) outstanding.splice(i, 1)
                        entry.resolve('failed')
                    })
                }
                const handle = {
                    id: entry.id,
                    kind: 'clipboard',
                    answered,
                    queued: true,
                    isSent: () => entry.sent,
                    markTimedOut () {
                        if (queued === entry) {
                            queued = null
                            for (const p of outstanding) p.timedOut = true
                            dispatch()
                            return
                        }
                        if (outstanding.includes(entry)) {
                            entry.timedOut = true
                            entry.resolve('failed')
                        }
                    },
                    cancelIfUnsent () { },
                }
                if (manual) lastManual = handle
                queued = entry
                return Promise.resolve()
            },
            handleFormatListResponse (ok: boolean) {
                const answered = outstanding.shift()
                if (!answered) return null
                answered.resolve(ok ? 'accepted' : 'refused')
                if (outstanding.length === 0 && queued) {
                    const next = queued
                    queued = null
                    next.sent = true
                    outstanding.push(next)
                    Promise.resolve().then(() => next.send()).catch(() => {
                        const i = outstanding.indexOf(next)
                        if (i >= 0) outstanding.splice(i, 1)
                        next.resolve('failed')
                    })
                }
                return { id: answered.id, kind: answered.kind, owner: answered.owner, alreadySettled: false }
            },
        }
    }

    // Case A: Deferred send fails on timeout -> zero Ctrl+V sent.
    {
        const coord = makeQueuedCoordinator()
        const h = pasteHarness(t, rdp, { coordinator: coord })
        h.session.ui.sendClipboardData = () => coord.announceClipboard(async () => { throw new Error('WASM send failed') }, true)
        copied.splice(0, copied.length, doc)
        h.svc.pasteClipboardFiles(h.pane)
        copied.splice(0)
        h.svc.pasteToAll(h.pane)
        await flushMicrotasks()
        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.deepEqual(h.sent, [], 'deferred text send failure must not authorize Ctrl+V')
    }

    // Case B: Deferred send succeeds on timeout -> Ctrl+V waits until send completes AND FormatListResponse confirms it.
    {
        const coord = makeQueuedCoordinator()
        const h = pasteHarness(t, rdp, { coordinator: coord })
        const events: string[] = []
        let finishSend!: () => void
        h.session.ui.ctrlV = () => { events.push('Ctrl+V'); h.sent.push('Ctrl+V') }
        h.session.ui.sendClipboardData = () => coord.announceClipboard(async () => {
            events.push('text-send-start')
            await new Promise<void>(r => { finishSend = r })
            events.push('text-send-done')
        }, true)

        copied.splice(0, copied.length, doc)
        h.svc.pasteClipboardFiles(h.pane)
        copied.splice(0)
        h.svc.pasteToAll(h.pane)
        await flushMicrotasks()

        // First timeout releases stuck file offer and starts dispatching text; Ctrl+V must NOT fire yet.
        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.deepEqual(events, ['text-send-start'], 'Ctrl+V must not fire while deferred text send is in flight')

        finishSend()
        await flushMicrotasks()
        assert.deepEqual(events, ['text-send-start', 'text-send-done'], 'Ctrl+V must still wait for acknowledgement')

        // First reply drains stuck file offer; second reply confirms text -> Ctrl+V fires strictly last.
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.deepEqual(events, ['text-send-start', 'text-send-done'])
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.deepEqual(events, ['text-send-start', 'text-send-done', 'Ctrl+V'])
    }

    // Case C: Deferred send succeeds on timeout, but confirmation never arrives -> fails cleanly with zero Ctrl+V.
    {
        const coord = makeQueuedCoordinator()
        const h = pasteHarness(t, rdp, { coordinator: coord })
        let sentCount = 0
        h.session.ui.sendClipboardData = () => coord.announceClipboard(async () => { sentCount++ }, true)
        copied.splice(0, copied.length, doc)
        h.svc.pasteClipboardFiles(h.pane)
        copied.splice(0)
        h.svc.pasteToAll(h.pane)
        await flushMicrotasks()

        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.equal(sentCount, 1)
        assert.deepEqual(h.sent, [])

        t.mock.timers.tick(3000)
        await flushMicrotasks()
        assert.deepEqual(h.sent, [], 'unconfirmed deferred text broadcast must fail cleanly without Ctrl+V')
    }
})

test('LocalFormatListCoordinator times out lost drop reply slot even after remote read or remote-copy teardown disarms watchdog', { skip: process.platform === 'win32' }, async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const rdp = await loadBundledRdp()

    // (a) Remote sends FileContentsRequest (disarming pasteAckTimeout) before lost FormatListResponse.
    {
        const h = pasteHarness(t, rdp)
        const upload = h.session.files.send([new File(['abcdefgh'], 'drop.txt')])
        assert.ok(upload)
        h.session.files.provider.handleFileContentsRequest({ streamId: 1, index: 0, flags: rdp.FileContentsFlags.SIZE, position: 0, size: 8 })
        t.mock.timers.tick(10_000)
        await flushMicrotasks()
        assert.equal(h.session.files.isSynchronized(), false, 'lost drop reply slot must time out even after remote read disarmed watchdog')
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.equal(h.session.files.isSynchronized(), true)
    }

    // (b) Remote copies files (tearing down upload and clearing pasteAckTimeout) before lost FormatListResponse.
    {
        const h = pasteHarness(t, rdp)
        const upload = h.session.files.send([new File(['drop'], 'drop.txt')])
        assert.ok(upload)
        h.session.files.provider.handleFilesAvailable([{ name: 'remote.txt', size: 1 }], 7)
        await upload
        t.mock.timers.tick(10_000)
        await flushMicrotasks()
        assert.equal(h.session.files.isSynchronized(), false, 'lost drop reply slot must time out even after remote-copy teardown')
        h.session.files.provider.handleFormatListResponse(true)
        await flushMicrotasks()
        assert.equal(h.session.files.isSynchronized(), true)
    }
})
