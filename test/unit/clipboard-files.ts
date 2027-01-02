// Files through the clipboard (src/fileTransfer.ts) go only where the clipboard does: what the plugin checks itself, on
// top of what the clipboard setting sets up in IronRDP's component (test/unit/clipboard.ts). Driven through IronRDP's
// own RdpFileTransferProvider (vendor/iron-remote-desktop-rdp.js, its WebAssembly initialised), with stand-ins for the
// desktop layer, the page's document, the browser's FileReader, Electron's clipboard and the remote's requests.
// Runs against the built plugin: npm run build && npm run test:unit
import { before, test } from 'node:test'
import assert from 'node:assert/strict'
import Module, { createRequire } from 'node:module'
import { mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const root = fileURLToPath(new URL('../../', import.meta.url))

/** Electron's clipboard as the plugin's `require('electron')` gets it: no files on it, and how often it was read. */
const electron = { reads: 0, clipboard: { read: () => { electron.reads++; return '' }, readBuffer: () => { electron.reads++; return Buffer.alloc(0) } } }
const load = (Module as any)._load
;(Module as any)._load = function (request: string, ...rest: unknown[]) {
    return request === 'electron' ? electron : load.call(this, request, ...rest)
}

/** An element, as far as the messages over the desktop use one. */
class FakeElement {
    className = ''
    textContent = ''
    title = ''
    readonly children: FakeElement[] = []
    append (...nodes: FakeElement[]) { this.children.push(...nodes) }
    addEventListener () { }
    remove () { }
}
;(globalThis as any).document = { createElement: () => new FakeElement() }

/** The browser's FileReader, as the provider reads what it hands out with it. */
;(globalThis as any).FileReader = class {
    result: ArrayBuffer | null = null
    error: unknown = null
    onload?: () => void
    onerror?: () => void
    readAsArrayBuffer (blob: Blob) {
        blob.arrayBuffer().then(b => { this.result = b; this.onload?.() }, e => { this.error = e; this.onerror?.() })
    }
    abort () { }
}

const { FileTransfer, entriesFor } = require('../../dist/fileTransfer.js')
let rdp: any

before(async () => {
    rdp = await import(pathToFileURL(root + 'vendor/iron-remote-desktop-rdp.js').href)
    await rdp.init('ERROR', readFileSync(root + 'vendor/ironrdp_web_bg.wasm'))
})

/** Lets the provider's reads and the promises after them run. */
const settle = async () => {
    for (let i = 0; i < 5; i++) {
        await new Promise(resolve => setImmediate(resolve))
    }
}

type Ways = { toRemote: boolean, fromRemote: boolean }
const BOTH: Ways = { toRemote: true, fromRemote: true }
const FROM_REMOTE: Ways = { toRemote: false, fromRemote: true }
const OFF: Ways = { toRemote: false, fromRemote: false }

/**
 * A FileTransfer over a stand-in desktop layer, its provider on a stand-in session: the ways the clipboard goes (they
 * can change, as the settings narrow them), what it logged and showed, what it handed the remote, and the remote's
 * requests for what is on its clipboard from here.
 */
function transfer (initial: Ways) {
    let ways = { ...initial }
    let viewOnly = false
    const listeners = new Map<string, (event: unknown) => void>()
    const classes = new Set<string>()
    const shown: string[] = []
    const layer = {
        addEventListener: (type: string, handler: (event: unknown) => void) => { listeners.set(type, handler) },
        removeEventListener: (type: string) => { listeners.delete(type) },
        contains: () => false,
        classList: {
            add: (...names: string[]) => names.forEach(n => classes.add(n)),
            remove: (...names: string[]) => names.forEach(n => classes.delete(n)),
            toggle: (name: string, on: boolean) => { on ? classes.add(name) : classes.delete(name) },
        },
        appendChild: (el: FakeElement) => { shown.push(el.children[0]?.textContent ?? '') },
    }
    const log: string[] = []
    const files = new FileTransfer(rdp, layer, (m: string) => log.push(m), () => ways, undefined, () => viewOnly)
    const provider = files.provider
    provider.setSession({ invokeExtension () { } })
    // What reaches the connection, each answer under the remote's number for its request.
    const handedOut: { streamId: number, isError: boolean, text: string }[] = []
    const submit = files.submit.bind(files)
    files.submit = (streamId: number, isError: boolean, data: Uint8Array) => {
        handedOut.push({ streamId, isError, text: new TextDecoder().decode(data) })
        submit(streamId, isError, data)
    }
    let streams = 0
    return {
        files, provider, listeners, classes, shown, log, handedOut,
        narrow (to: Ways) { ways = { ...to } },
        setViewOnly (on: boolean) { viewOnly = on },
        /** The remote asks for a file it was offered, as pasting it there does: its size, then its contents. */
        async paste (size: number) {
            provider.handleFileContentsRequest({ streamId: ++streams, index: 0, flags: rdp.FileContentsFlags.SIZE, position: 0, size: 8 })
            provider.handleFileContentsRequest({ streamId: ++streams, index: 0, flags: rdp.FileContentsFlags.RANGE, position: 0, size })
            await settle()
            return handedOut.slice(-2)
        },
    }
}

test('the remote asks the provider itself for what it was offered: the plugin\'s check is what it gets to', () => {
    // The provider hands its file contents callback to IronRDP as a closure that calls the method on the provider, so
    // the one FileTransfer puts on the instance answers. A build that bound the method early would bypass it.
    assert.match(readFileSync(root + 'vendor/iron-remote-desktop-rdp.js', 'utf8'), /\((\w+)\) => this\.handleFileContentsRequest\(\1\)/)
})

test('files offered while the clipboard went both ways aren\'t handed out once it narrows, pasted before or not', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const c = transfer(BOTH)
    try {
        c.files.send([new File(['the secret file'], 'secret.txt')])
        const served = await c.paste(15)
        assert.deepEqual(served.map(s => [s.isError, s.text]), [[false, '\x0f\0\0\0\0\0\0\0'], [false, 'the secret file']])
        // The provider keeps them to paste again. The setting narrows: pasted again there, they aren't handed out.
        c.narrow(FROM_REMOTE)
        assert.deepEqual((await c.paste(15)).map(s => [s.isError, s.text]), [[true, ''], [true, '']])
        assert.deepEqual(c.log.filter(m => /not sent/.test(m)), ['files: not sent: this computer\'s clipboard doesn\'t go to the remote'])
        assert.equal(c.shown.at(-1), 'Not sent: the clipboard only goes from this desktop to this computer.')
        // Said once, however often the remote asks.
        await c.paste(15)
        assert.equal(c.log.filter(m => /not sent/.test(m)).length, 1)
    } finally {
        c.files.dispose()
    }

    // Offered, and not pulled yet when the setting narrows (off, this time).
    const d = transfer(BOTH)
    try {
        d.files.send([new File(['another secret'], 'other.txt')])
        d.narrow(OFF)
        assert.deepEqual((await d.paste(14)).map(s => [s.isError, s.text]), [[true, ''], [true, '']])
        assert.equal(d.shown.at(-1), 'Not sent: clipboard sharing with this desktop is off.')
    } finally {
        d.files.dispose()
    }
})

test('files dropped on the desktop aren\'t offered where this computer\'s clipboard doesn\'t go, nor pasted onto the console', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    for (const ways of [FROM_REMOTE, OFF, BOTH]) {
        const c = transfer(ways)
        try {
            let read = 0
            c.provider.handleDrop = async () => { read++; return [] }
            const swallowed: string[] = []
            const event = { dataTransfer: { types: ['Files'] }, preventDefault: () => swallowed.push('default'), stopPropagation: () => swallowed.push('propagation') }
            c.listeners.get('dragover')!(event)
            // The layer shows where they would go, or that they don't.
            assert.deepEqual([...c.classes].sort(), ways.toRemote ? ['trd-drop-target'] : ['trd-drop-refused', 'trd-drop-target'])
            c.listeners.get('drop')!(event)
            await settle()
            assert.deepEqual(c.classes.size, 0)
            // Taken either way: Tabby would otherwise type their paths into the console under the desktop.
            assert.deepEqual(swallowed, ['default', 'propagation', 'default', 'propagation'])
            assert.equal(read, ways.toRemote ? 1 : 0)
            assert.equal(c.shown.length, ways.toRemote ? 0 : 1)
        } finally {
            c.files.dispose()
        }
    }
})

test('picking files to send is refused before the picker shows, and sending them is refused', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const c = transfer(FROM_REMOTE)
    try {
        let picked = 0
        let offered = 0
        c.provider.showFilePicker = async () => { picked++; return [new File(['x'], 'x.txt')] }
        c.provider.uploadFiles = () => { offered++; return { transferIds: new Map(), completion: new Promise(() => { }) } }
        await c.files.pickAndSend()
        assert.equal(c.files.send([new File(['x'], 'x.txt')]), null)
        assert.deepEqual([picked, offered], [0, 0])
        assert.equal(c.shown.at(-1), 'Not sent: the clipboard only goes from this desktop to this computer.')
        // Both ways, they are.
        c.narrow(BOTH)
        await c.files.pickAndSend()
        assert.deepEqual([picked, offered], [1, 1])
    } finally {
        c.files.dispose()
    }
})

test('⌘V on such a desktop doesn\'t look for files copied here: this computer\'s clipboard isn\'t even read', t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    for (const ways of [FROM_REMOTE, OFF]) {
        const c = transfer(ways)
        try {
            electron.reads = 0
            assert.equal(c.files.pasteClipboardFiles(), 'none')
            assert.equal(electron.reads, 0)
        } finally {
            c.files.dispose()
        }
    }
    // Where it goes, it is read (and holds no files here).
    const c = transfer(BOTH)
    try {
        electron.reads = 0
        assert.equal(c.files.pasteClipboardFiles(), 'none')
        assert.ok(electron.reads > 0)
    } finally {
        c.files.dispose()
    }
})

test('files copied on the remote aren\'t offered where nothing comes from it, and an earlier offer can\'t be saved', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const off = transfer(OFF)
    try {
        off.provider.handleFilesAvailable([{ name: 'report.pdf', size: 3 }], 7)
        assert.deepEqual(off.files.offered, [])
        assert.deepEqual(off.shown, [])
        assert.deepEqual(off.log, ['files: the remote copied 1; not offered: its clipboard doesn\'t come here'])
    } finally {
        off.files.dispose()
    }

    // Offered while it came here; then the setting turns it off, and Save to Downloads is pressed.
    const c = transfer(FROM_REMOTE)
    try {
        let fetched = 0
        c.provider.downloadFile = () => { fetched++; return { completion: Promise.reject(new Error('fetched from the remote')) } }
        c.provider.handleFilesAvailable([{ name: 'report.pdf', size: 3 }], 7)
        assert.equal(c.files.offered.length, 1)
        assert.equal(c.shown.at(-1), '1 file copied on the remote desktop')
        c.narrow(OFF)
        assert.deepEqual(await c.files.saveAll(fileURLToPath(new URL('./not-there', import.meta.url))), [])
        assert.equal(fetched, 0)
        assert.equal(c.shown.at(-1), 'Not saved: clipboard sharing with this desktop is off.')
    } finally {
        c.files.dispose()
    }
})

test('in view only no files go either way: none are sent or handed out, and the remote\'s copies aren\'t offered', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const c = transfer(BOTH)
    try {
        c.files.send([new File(['the secret file'], 'secret.txt')])
        assert.deepEqual((await c.paste(15)).map(s => s.isError), [false, false])
        c.setViewOnly(true)
        // Pasted again there, as the provider keeps them: not handed out, and said why.
        assert.deepEqual((await c.paste(15)).map(s => [s.isError, s.text]), [[true, ''], [true, '']])
        assert.equal(c.shown.at(-1), 'Not sent: this desktop is in view only.')
        // Nor sent from here, dropped or picked.
        const sent = c.log.length
        c.files.send([new File(['another'], 'another.txt')])
        assert.deepEqual(c.log.slice(sent), ['files: not sent: the desktop is in view only'])
        // Copied there: not offered, and nothing to save.
        c.provider.handleFilesAvailable([{ name: 'report.pdf', size: 3 }], 7)
        assert.equal(c.log.at(-1), 'files: the remote copied 1; not offered: the desktop is in view only')
        assert.ok(!c.shown.includes('1 file copied on the remote desktop'))
        // View only ends: they go again.
        c.setViewOnly(false)
        assert.deepEqual((await c.paste(15)).map(s => [s.isError, s.text]), [[false, '\x0f\0\0\0\0\0\0\0'], [false, 'the secret file']])
        c.provider.handleFilesAvailable([{ name: 'report.pdf', size: 3 }], 8)
        assert.equal(c.shown.at(-1), '1 file copied on the remote desktop')
    } finally {
        c.files.dispose()
    }
})

test('narrowed while connected: the files offered there are taken back, a paste still pulling them included', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    // Offered, not pulled yet: the paste fails at once, and says so, rather than waiting for the remote that won't get them.
    const c = transfer(BOTH)
    try {
        const pasting = c.files.send([new File(['the secret file'], 'secret.txt')])
        assert.equal(c.provider.isUploadInProgress(), true)
        c.narrow(FROM_REMOTE)
        c.files.revoke()
        await pasting
        assert.equal(c.provider.isUploadInProgress(), false)
        assert.equal(c.shown.at(-1), 'Copying to the remote desktop failed: this computer\'s clipboard doesn\'t go to this desktop any more')
        assert.deepEqual((await c.paste(15)).map(s => [s.isError, s.text]), [[true, ''], [true, '']])
    } finally {
        c.files.dispose()
    }
    // Pasted there before: the provider keeps them to paste again, and drops them.
    const d = transfer(BOTH)
    try {
        d.files.send([new File(['the secret file'], 'secret.txt')])
        await d.paste(15)
        assert.ok(d.provider.retainedFiles, 'kept for pasting again')
        d.narrow(OFF)
        d.files.revoke()
        assert.equal(d.provider.retainedFiles, undefined)
        assert.deepEqual((await d.paste(15)).map(s => [s.isError, s.text]), [[true, ''], [true, '']])
    } finally {
        d.files.dispose()
    }
})

test('Save to Downloads stops between files once nothing comes from the remote any more', async () => {
    const c = transfer(FROM_REMOTE)
    // The real path, as saveAll gives its paths: the temporary folder can be behind a link (macOS's default).
    const dir = realpathSync(mkdtempSync(join(tmpdir(), 'trd-save-')))
    try {
        const fetched: string[] = []
        let release!: () => void
        const held = new Promise<void>(resolve => { release = resolve })
        // The first file takes a while to arrive; the setting turns the clipboard off meanwhile.
        c.provider.downloadFile = (file: { name: string }) => {
            fetched.push(file.name)
            return { completion: (fetched.length === 1 ? held : Promise.resolve()).then(() => new Blob([`contents of ${file.name}`])) }
        }
        c.provider.handleFilesAvailable([{ name: 'one.txt', size: 15 }, { name: 'two.txt', size: 15 }, { name: 'three.txt', size: 17 }], 7)
        const saving = c.files.saveAll(dir)
        await settle()
        c.narrow(OFF)
        release()
        const saved = await saving
        assert.deepEqual(fetched, ['one.txt'])
        assert.deepEqual(saved.map((f: string) => f.slice(dir.length + 1)), ['one.txt'])
        assert.deepEqual(readdirSync(dir), ['one.txt'])
        assert.equal(c.shown.at(-1), 'Stopped saving: clipboard sharing with this desktop is off now (1 file saved).')
    } finally {
        c.files.dispose()
        rmSync(dir, { recursive: true, force: true })
    }
})

test('expired file reads discard adapter bookkeeping without replying to a reused stream', () => {
    const c = transfer(BOTH)
    try {
        const discarded: number[] = []
        c.provider.discardFileContentsRequest = (stream: number) => discarded.push(stream)
        c.files.reading = [{ streamId: 77, number: 123, since: 0, bytes: 4 }]
        c.files.served.set(123, { streamId: 77 })
        c.files.expire()
        assert.deepEqual(c.handedOut, [])
        assert.deepEqual(discarded, [77])
        assert.equal(c.files.reading.length, 0)
        assert.equal(c.files.served.size, 0)
    } finally { c.files.dispose() }
})

test('queueing a replacement file offer before the earlier answer never serves the replacement bytes under the earlier filename', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const c = transfer(BOTH)
    const advertised: string[][] = []
    const origSend = c.provider.sendInitiateFileCopy.bind(c.provider)
    c.provider.sendInitiateFileCopy = (files: any[]) => {
        advertised.push(files.map((f: any) => f.name))
        return origSend(files)
    }
    try {
        // Offer A goes onto the wire; before A is answered, replacement B is queued behind A.
        c.files.send([new File(['AAA-first'], 'A.txt')])
        c.files.send([new File(['BBBBBB-second-file'], 'B.txt')])
        assert.deepEqual(advertised, [['A.txt']], 'only A.txt has been sent to the session on the wire')

        // Remote reads index 0 for A while B is still queued: must receive A's size and bytes, never B's.
        const servedA = await c.paste(9)
        assert.deepEqual(
            servedA.map(s => [s.isError, s.text]),
            [[false, '\x09\0\0\0\0\0\0\0'], [false, 'AAA-first']],
            'index 0 must return A.txt bytes while B.txt is still queued',
        )

        // Once A is answered, B flushes onto the wire and index 0 now serves B's bytes.
        c.provider.handleFormatListResponse(true)
        assert.deepEqual(advertised, [['A.txt'], ['B.txt']])
        const servedB = await c.paste(18)
        assert.deepEqual(
            servedB.map(s => [s.isError, s.text]),
            [[false, '\x12\0\0\0\0\0\0\0'], [false, 'BBBBBB-second-file']],
        )
        c.provider.handleFormatListResponse(true)

        // Same invariant for DiskFile entries read via FileTransfer.fetch().
        const dir = realpathSync(mkdtempSync(join(tmpdir(), 'trd-queued-disk-')))
        t.after(() => rmSync(dir, { recursive: true, force: true }))
        const diskA = join(dir, 'diskA.txt')
        const diskB = join(dir, 'diskB.txt')
        writeFileSync(diskA, 'DISK-AAA')
        writeFileSync(diskB, 'DISK-BBBBBB-LONG')
        const submitWaiters: (() => void)[] = []
        const origSubmit = c.files.submit.bind(c.files)
        c.files.submit = (streamId: number, isError: boolean, data: Uint8Array) => {
            origSubmit(streamId, isError, data)
            for (const notify of submitWaiters.splice(0)) { notify() }
        }
        const waitForHandedOut = async (target: number) => {
            while (c.handedOut.length < target) {
                await new Promise<void>(resolve => submitWaiters.push(resolve))
            }
        }
        c.files.send(entriesFor([diskA]).entries, true)
        c.files.send(entriesFor([diskB]).entries, true)
        const beforeDiskA = c.handedOut.length
        c.paste(8)
        await waitForHandedOut(beforeDiskA + 2)
        assert.deepEqual(
            c.handedOut.slice(beforeDiskA).map(s => [s.isError, s.text]),
            [[false, '\x08\0\0\0\0\0\0\0'], [false, 'DISK-AAA']],
            'DiskFile index 0 must return diskA bytes while diskB is queued',
        )
        c.provider.handleFormatListResponse(true)
        const beforeDiskB = c.handedOut.length
        c.paste(16)
        await waitForHandedOut(beforeDiskB + 2)
        assert.deepEqual(
            c.handedOut.slice(beforeDiskB).map(s => [s.isError, s.text]),
            [[false, '\x10\0\0\0\0\0\0\0'], [false, 'DISK-BBBBBB-LONG']],
        )
    } finally {
        c.files.dispose()
    }
})

test('IronRDP serves A bytes across the WASM handoff and under A lock after B dispatches, preserving dataId and offerId', async t => {
    const dir = realpathSync(mkdtempSync(join(tmpdir(), 'trd-handoff-lock-')))
    t.after(() => rmSync(dir, { recursive: true, force: true }))
    const diskA = join(dir, 'A.txt')
    const diskB = join(dir, 'B.txt')
    writeFileSync(diskA, 'DISK-AAA')
    writeFileSync(diskB, 'DISK-BBBBBB-LONG')

    // Stand-in for the rebuilt Patch 0088 RdpFileTransferProvider with immutable offer/lock snapshots.
    const seenRequests: any[] = []
    class PatchedProvider {
        readonly defersUploadActivation = true
        private nextOfferId = 1
        private listeners = new Map<string, Set<(...args: any[]) => void>>()
        private snapshots = new Map<number, any[]>()
        private locks = new Map<number, any[]>()
        private activeOfferId = 0
        private outstanding: Array<{ owner: number, resolve: (o: string) => void }> = []
        private queued: { owner: number, send: () => void, resolve: (o: string) => void } | null = null
        private lastOffer: any = null
        private coordinator: any

        constructor () {
            let seq = 0
            this.coordinator = {
                isSynchronized: () => true,
                onSynchronized: () => () => { },
                onAnnouncement: () => () => { },
                takeLastManualClipboardOffer: () => null,
                announceFiles: (send: () => void, owner: number) => {
                    let resolve!: (o: string) => void
                    const answered = new Promise<string>(r => { resolve = r })
                    const entry = { owner, send, resolve }
                    if (this.outstanding.length === 0) {
                        this.outstanding.push({ owner, resolve })
                        send()
                    } else {
                        this.queued = entry
                    }
                    return { id: ++seq, kind: 'files', answered, markTimedOut () { }, cancelIfUnsent () { } }
                },
                handleFormatListResponse: (ok: boolean) => {
                    const answered = this.outstanding.shift()
                    if (!answered) return null
                    answered.resolve(ok ? 'accepted' : 'refused')
                    if (this.outstanding.length === 0 && this.queued) {
                        const next = this.queued
                        this.queued = null
                        this.outstanding.push({ owner: next.owner, resolve: next.resolve })
                        next.send()
                    }
                    return { id: answered.owner, kind: 'files', owner: answered.owner, alreadySettled: false }
                },
            }
        }

        on (event: string, fn: (...args: any[]) => void) {
            if (!this.listeners.has(event)) this.listeners.set(event, new Set())
            this.listeners.get(event)!.add(fn)
        }
        emit (event: string, ...args: any[]) {
            for (const fn of this.listeners.get(event) ?? []) fn(...args)
        }
        getFormatListCoordinator () { return this.coordinator }
        getLastFileOffer () { return this.lastOffer }
        getUploadFilesForRequest (req: { dataId?: number, offerId?: number }) {
            if (req.dataId !== undefined) return this.locks.get(req.dataId)
            if (req.offerId !== undefined) return this.snapshots.get(req.offerId)
            return this.snapshots.get(this.activeOfferId)
        }
        uploadFiles (entries: any[]) {
            const offerId = this.nextOfferId++
            this.lastOffer = this.coordinator.announceFiles(() => {
                this.snapshots.set(offerId, entries)
                this.activeOfferId = offerId
                this.emit('upload-dispatched', new Map(), entries, offerId)
            }, offerId)
            return { transferIds: new Map(), completion: new Promise<void>(() => { }) }
        }
        handleLock (dataId: number, offerId: number) {
            const snap = this.snapshots.get(offerId)
            if (snap) this.locks.set(dataId, snap)
        }
        handleUnlock (dataId: number) { this.locks.delete(dataId) }
        handleFormatListResponse (ok: boolean) {
            this.coordinator.handleFormatListResponse(ok)
            this.emit('format-list-response', ok)
        }
        handleFileContentsRequest (req: any) {
            seenRequests.push({ ...req })
            const entries = this.getUploadFilesForRequest(req)
            const file = entries?.[req.index]?.file
            if (!file) {
                this.sendSubmitFileContents(req.streamId, true, new Uint8Array())
                return
            }
            if (req.flags === 1) {
                const buf = new Uint8Array(8)
                new DataView(buf.buffer).setBigUint64(0, BigInt(file.size), true)
                this.sendSubmitFileContents(req.streamId, false, buf)
                return
            }
            const reader = new (globalThis as any).FileReader()
            reader.onload = () => this.sendSubmitFileContents(req.streamId, false, new Uint8Array(reader.result))
            reader.readAsArrayBuffer(file.slice(req.position, req.position + req.size))
        }
        sendSubmitFileContents (_streamId: number, _isError: boolean, _data: Uint8Array) { }
        clearUploadSnapshots () { this.snapshots.clear(); this.locks.clear() }
        dispose () { this.clearUploadSnapshots() }
    }

    const layer = {
        addEventListener () { }, removeEventListener () { }, contains: () => false,
        classList: { add () { }, remove () { }, toggle () { } }, appendChild () { },
    }
    const handedOut: { streamId: number, isError: boolean, text: string }[] = []
    const files = new FileTransfer({ RdpFileTransferProvider: PatchedProvider }, layer, () => { }, () => BOTH)
    t.after(() => files.dispose())
    const submitWaiters: (() => void)[] = []
    files.submit = (streamId: number, isError: boolean, data: Uint8Array) => {
        handedOut.push({ streamId, isError, text: new TextDecoder().decode(data) })
        for (const notify of submitWaiters.splice(0)) notify()
    }
    const waitFor = async (count: number) => {
        while (handedOut.length < count) {
            await new Promise<void>(resolve => submitWaiters.push(resolve))
        }
    }

    // Offer A dispatches (offerId = 1); remote locks A under dataId = 42; B queues behind A (offerId = 2).
    files.send(entriesFor([diskA]).entries, true)
    files.provider.handleLock(42, 1)
    files.send(entriesFor([diskB]).entries, true)

    // (a) A's FormatListResponse flushes B onto WASM BEFORE an already-queued content request for A arrives.
    files.provider.handleFormatListResponse(true)
    files.provider.handleFileContentsRequest({ streamId: 10, index: 0, flags: 1, position: 0, size: 8, offerId: 1 })
    files.provider.handleFileContentsRequest({ streamId: 11, index: 0, flags: 2, position: 0, size: 8, offerId: 1 })
    await waitFor(2)
    assert.deepEqual(handedOut.map(h => [h.streamId, h.isError, h.text]), [
        [10, false, '\x08\0\0\0\0\0\0\0'],
        [11, false, 'DISK-AAA'],
    ])
    assert.equal(seenRequests[0].offerId, 1, 'FileTransfer must preserve offerId when forwarding')
    assert.equal(seenRequests[1].offerId, 1, 'FileTransfer must preserve offerId for RANGE')

    // (b) After B's FormatList is accepted, a content request carrying A's lock (dataId: 42) still serves A.
    files.provider.handleFormatListResponse(true)
    files.provider.handleFileContentsRequest({ streamId: 12, index: 0, flags: 2, position: 0, size: 8, dataId: 42 })
    await waitFor(3)
    assert.deepEqual([handedOut[2].streamId, handedOut[2].isError, handedOut[2].text], [12, false, 'DISK-AAA'])
    assert.equal(seenRequests[2].dataId, 42, 'FileTransfer must preserve dataId when forwarding')

    // Unlocking dataId 42 stops serving A and fails instead of serving B.
    files.provider.handleUnlock(42)
    files.provider.handleFileContentsRequest({ streamId: 13, index: 0, flags: 2, position: 0, size: 8, dataId: 42 })
    await waitFor(4)
    assert.deepEqual([handedOut[3].streamId, handedOut[3].isError], [13, true])

    // B's own request serves B's bytes.
    files.provider.handleFileContentsRequest({ streamId: 14, index: 0, flags: 2, position: 0, size: 16, offerId: 2 })
    await waitFor(5)
    assert.deepEqual([handedOut[4].streamId, handedOut[4].isError, handedOut[4].text], [14, false, 'DISK-BBBBBB-LONG'])
})

test('offerReasons stays bounded across repeated completed and rejected uploads', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const c = transfer(BOTH)
    try {
        // 50 repeated completed uploads must clear currentOffer on completion and leave offerReasons empty.
        for (let i = 0; i < 50; i++) {
            const done = c.files.send([new File(['ok'], `done-${i}.txt`)])
            assert.ok(done)
            c.provider.handleFormatListResponse(true)
            await c.paste(2)
            await done
        }
        assert.equal((c.files as any).currentOffer, null, 'completed upload must clear currentOffer')
        assert.equal((c.files as any).offerReasons.size, 0, 'completed uploads must not grow offerReasons')

        // 50 repeated refused uploads must keep offerReasons bounded.
        for (let i = 0; i < 50; i++) {
            const done = c.files.send([new File(['no'], `refused-${i}.txt`)])
            assert.ok(done)
            const waited = c.files.offerAnswered(3000)
            c.provider.handleFormatListResponse(false)
            assert.equal(await waited, false)
            await done
        }
        assert.ok((c.files as any).offerReasons.size <= 32, `expected offerReasons <= 32, got ${(c.files as any).offerReasons.size}`)
    } finally {
        c.files.dispose()
    }
})
