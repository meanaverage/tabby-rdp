# IronRDP, patched

tabby-rdp's remote desktop is [IronRDP](https://github.com/Devolutions/IronRDP)'s web client (Rust compiled to
WebAssembly, plus its `iron-remote-desktop` web component), bundled in `vendor/`. The base is the December 8, 2026 release of
[web component 0.12.1 and RDP backend 0.9.0](https://github.com/Devolutions/IronRDP/commit/ff5fdbd89bbe780938d48e61d8b8b936c7544555).
The patches add Tabby's desktop integration and resource limits.

`vendor/` is built from IronRDP at [`BASE_COMMIT`](BASE_COMMIT) with the patches in [`patches/`](patches) applied in
order, by `npm run build:ironrdp` ([`scripts/build-ironrdp.sh`](../scripts/build-ironrdp.sh)). `BASE_COMMIT` has to be
one of IronRDP's own commits, in the history of its `master`: GitHub serves a commit from any fork of IronRDP through
IronRDP's address too, so the build checks that before it uses one. The build also writes `vendor/SHA256SUMS`: the
hashes of the base commit, each patch and each file it built, with how and where it was built in comments. The unit
tests check `vendor/` and the series against it on every change, hidden files included; CI rebuilds `vendor/` and
compares every file either side has, byte for byte, when the series, the build or `vendor/` change, and before a
release is staged ([`ironrdp.yml`](../.github/workflows/ironrdp.yml); [below](#reproducing-vendor)). The checks are in
[`scripts/check-vendor.mjs`](../scripts/check-vendor.mjs).

The Tabby build uses Vite's `tabby` mode to bundle JavaScript without the npm declaration rollup. CI runs the
web component's and RDP backend's separate type checks and test suites.

The WebAssembly ships as its own file, `vendor/ironrdp_web_bg.wasm`. Vite's library build inlines it into
`iron-remote-desktop-rdp.js` as a ~7 MB base64 data URL, which supply-chain scanners flag as obfuscated code, so the
build script takes it back out (checking it is byte for byte wasm-pack's output) and points the bundle's default at
the file next to it. The plugin reads the file itself and passes the bytes to `init` (patch 9), since `fetch()` of
`file://` URLs is up to the Electron build.

The local prototype for issue #49 also builds `vendor/ironrdp-factory.js` from that standalone JavaScript bundle,
through [`make-ironrdp-factory.mjs`](../scripts/make-ironrdp-factory.mjs). It parses the bundle's exports and puts its
entire body inside `createBackend(compiledModule, logLevel, logSink?)`: each call owns the wasm-bindgen heap tables, memory
views, classes and finalizers. The web component is registered once and takes that desktop's backend; the compiled
module is shared, the instance is not. The build uses TypeScript's parser from the RDP package's installed build
dependencies. No new Rust patch or WASM rebuild is needed for this factory. See [prototype notes](../docs/wasm-isolation-prototype.md)
for measurements, checks and remaining live tests.

## Moving to web 0.12.1

“Fits” means the previous patch applies unchanged. “Changed” includes patches whose code moved without changing the limit. Numbers stay stable across releases.

| Patch | Decision | Behavior on this base |
|---|---|---|
| 2 | Dropped | [#2006](https://github.com/Devolutions/IronRDP/pull/2006) measures the host element and tests the window fallback. |
| 5 | Changed | Keep the per-session EGFX switch and canvas resize callback alongside the new codec selection. |
| 7 | Changed | Enable microphone capture independently of the new audio playback mode and drive replies. |
| 8 | Changed | [#2551](https://github.com/Devolutions/IronRDP/pull/2551) handles asynchronous AVC420. Keep the host decoder for AVC444 main views, ordered completion, stream retirement and the limits below. Use the session's graphics output and DVC routing paths. |
| 9 | Changed | Adapt the module argument to the new backend imports. |
| 11 | Fits | Forward host key events through the component. |
| 13 | Fits | Restrict automatic clipboard sync to the focused pane. |
| 14 | Fits | Retain the WebKit pixel conversion fallback. |
| 15 | Changed | Keep the host filesystem worker separate from [#2472](https://github.com/Devolutions/IronRDP/pull/2472)'s request and reply API. The latter limits pending requests to 4,096 without the byte budget in patch 20. |
| 17 | Fits | Read distant picture regions separately. |
| 18 | Changed | Check declared and wire sizes before [#2602](https://github.com/Devolutions/IronRDP/pull/2602)'s decompression callback and decoded bytes before reassembly. Apply the sound limit on the static processor. |
| 19 | Changed | Apply the graphics channel limit in the relocated EGFX client. Keep the aggregate reservation limit. |
| 20 | Changed | Apply the 1,024-request and 64 MiB limits to the host worker in its own module. |
| 25 | Changed | Use `CredsspAuth::Ntlm` for the version tests alongside the new authentication tests. |
| 27 | Changed | Reuse [#2346](https://github.com/Devolutions/IronRDP/pull/2346)'s bounded scan. Keep its prefix behavior for servers. Clients refuse the whole oversized offer, clear stale data and accept the next copy. Count empty ANSI names too. |
| 31 | Changed | Apply the Planar size checks in the relocated graphics client. |
| 32 | Fits | Stream ClearCodec bands. |
| 33 | Fits | Limit pointer dimensions. |
| 34 | Fits | Limit the pointer cache. |
| 35 | Fits | Bound Progressive history. |
| 36 | Fits | Bound tile work per bitmap. |
| 37 | Changed | Stream Progressive blocks with the release's tile size, quantization count and index checks. Corrupt the encoded index to exercise decoder rejection. |
| 38 | Changed | Move the fallible ClearCodec conversion to the new client path. |
| 39 | Fits | Stream residual and subcodec data. |
| 40 | Fits | Decode NSCodec by row. |
| 41 | Fits | Bound cumulative subcodec paint work. |
| 42 | Changed | Apply surface admission checks in the relocated client. |
| 43 | Changed | Limit external AVC rectangles in the relocated client. Exercise the 32 MiB queue budget with legal 65,535-rectangle pictures and held commands. |
| 44 | Changed | Preserve the command and byte budgets alongside asynchronous picture completion. |
| 45 | Changed | Decode incrementally in the new EGFX client. |
| 46 | Changed | Bound frame count in the relocated message loop. |
| 47 | Fits | Bound pending browser decoder input. |
| 48 | Changed | Retire streams in the relocated client and host decoder module. |
| 49 | Fits | Limit concurrent pixel readback bytes. |
| 50 | Fits | Compute rectangle bounds iteratively. |
| 51 | Fits | Rate-limit decoder creation. |
| 52 | Fits | Tighten history and handle allocation failures. |
| 53 | Changed | Account for pixel events in the host decoder module and preserve drive replies in the session loop. |
| 54 | Fits | Bound active decoders and wait for key frames. |
| 57 | Fits | Forward diagnostic lines to the host. |
| 69 | Changed | Preserve the return value of invokeExtension when adding clipboard pause. |
| 70 | Fits | Recheck pause after asynchronous reads. |
| 72 | Changed | Keep the JavaScript-only build. Import CredentialsRequirement from source because this mode omits dist/index.d.ts. |
| 74 | Fits | Limit active dynamic channels. |
| 75 | Fits | Scope clipboard permission changes to the connection. |
| 80 | Fits | Serialize remote clipboard writes across panes. |
| 81 | Added | [#2625](https://github.com/Devolutions/IronRDP/commit/530d84343191e7778375c031d5dd926f70c903ff) supplies physical dimensions for the scale selected by the host at connect and resize. |
| 82 | Added | [#2911](https://github.com/Devolutions/IronRDP/commit/148a65df2f089d6ee436b2519f02b5dbb81ea157) uses the supplied credentials when a server such as xrdp selects TLS after a CredSSP offer. |
| 83 | Added | Skip empty AVC views and preserve the release’s unavailable frame queue depth. Only submitted views need decoder callbacks. |
| 84 | Added | Carry the cropped side in the PNG data URL. Use its ratio to the fitted side for cursor density and retain the estimate for older bundles. |
| 85 | Added | [#2626](https://github.com/Devolutions/IronRDP/commit/888258e52ad35a79d5419144420ddb526ffb6698) sends the latest held layout once, fitted to the server’s Display Control capabilities. Later resizes go directly to the channel. |
| 86 | Added | Pass optional millimetre dimensions and scale through both JavaScript wrappers to the session. |
| 87 | Added | Tag pending remote clipboard data requests with their offer and lock, and drop late answers belonging to replaced remote offers. |
| 88 | Added | Serialize outbound clipboard format lists across monitoring, withdrawals, manual sends and file uploads, and match `FormatListResponse` to the offer it answers. |
| 89 | Added | Preserve held left or right Ctrl in `sendCtrlV`, ignore unmatched modifier keyups in `updateModifierKeyState`, and clear tracked modifiers on `releaseAllInputs`, connect and shutdown. |

The RDP backend now asks for credentials through `credentialsCallback` and ignores the old account fields.
The plugin supplies the username, password and domain through that callback when available. Older bundles use the configuration fields.
Windows Retina sessions still need the initial `desktopScaleFactor` setting from [#188](https://github.com/meanaverage/tabby-rdp/pull/188).
Patch 81 measures the desktop at the requested scale. It cannot infer the host's choice of scale from the pixel dimensions alone.

## The patches

Patch 69 carries the host clipboard-pause API from [tabby-rdp #155](https://github.com/meanaverage/tabby-rdp/pull/155), renumbered after the upstream corrections. It pauses text and pictures in both directions during view only; file permissions are enforced by the host. Patch 70 also rechecks the pause after asynchronous clipboard reads, so an in-flight manual send cannot cross a view-only transition.

Patch 75 keeps clipboard polling, permission changes and deferred writes with their connection. A denied read pauses outgoing polling until permission is granted. If an automatic incoming write fails, the latest remote copy remains available through the component's manual clipboard API.
Patch 80 serializes remote clipboard writes across panes in the same document. A pane with a queued copy waits for focus and any write already in progress when the copy arrived. A later write from another pane leaves the older copy available for an explicit save. Delayed writes and automatic format retries check for intervening local changes when clipboard reading is enabled. The component repeats that check if the pane or window loses focus during the read. If the second read fails or focus changes again, the remote copy remains available for manual save. Receive-only sessions accept remote copies without reading the local clipboard. A pane that pauses, closes or reconnects drops queued copies and format retries. A file-only clipboard offer retires an older text retry before handling the file offer.
A private web clipboard format identifies remote copies across windows, reloads and clipboard history, including HTML and PNG that Chromium converts. An explicit send transfers the ordinary formats and strips the marker. Browsers without marker support suppress a matching remote copy until the monitor observes different clipboard contents.
Patch 75 also releases the WebAssembly session immediately if a connection attempt returns after it has been replaced or closed.

Patch 87 tags each pending remote `FormatDataRequest` in `ironrdp-cliprdr` and `ironrdp-web` with the remote offer identifier and outgoing clipboard lock it was issued for, dropping late `FormatDataResponse` answers from replaced remote offers instead of publishing stale text or pairing a stale file list with a newer lock.
Patch 88 coordinates outbound `FormatList` announcements across automatic clipboard monitoring, empty withdrawals, manual sends and file uploads so file offers wait behind unanswered announcements, coalesce while queued, keep timed-out wire slots reserved, and cannot be cleared or failed by an earlier refusal. Text announcements wait only behind a live file offer so text-only use and text pasting after a missing answer remain unchanged.
Patch 89 checks `modifierKeyPressed` for held left or right Ctrl in `sendCtrlV` so pasting does not release a held Ctrl key, ignores unmatched modifier keyups in `updateModifierKeyState`, and clears tracked modifiers in `releaseAllInputs`, `connect` and `shutdown`.

Static channels default to 64 MiB per message. Clipboard permits 256 MiB, and audio and DRDYNVC permit 1 MiB.
Patches 18 and 74 let a configured static-channel set override the DRDYNVC default while preserving explicit processor
limits. Dynamic channels default to 64 MiB, with graphics permitting 256 MiB and display/audio-input control
permitting 1 MiB. All incomplete dynamic messages together may reserve at most the largest limit of a channel
opened in that session. Exceeding a client message or reassembly limit returns a protocol error and ends the session.

Patch 74 caps the client at 64 active dynamic channels, bounding their retained RDP8-Lite histories to 512 KiB.
The client declines a new channel when every slot is occupied. Closing a channel frees its slot.

Security patch **25 — require nonce-bound CredSSP version 5 or later** rejects legacy server TSRequests before
NTLM AUTHENTICATE or public-key binding is generated, addressing CVE-2018-0886. There is no legacy override.
Offline protocol tests cover versions 2–6. Adapted from the local security candidate; not submitted upstream.

Security patches keep their original candidate numbers so separate release fixes can be combined without renumbering.
Servers offering only CredSSP versions 2–4 must be updated before connecting; TLS certificate acceptance does not bypass this requirement.

Clipboard format lists are limited independently of clipboard content size. Repeated supported formats no longer trigger repeated full-list scans; supported format preference remains MIME HTML over Windows HTML, and PNG over MIME PNG, DIBv5, then DIB.

Drive queue limits include the request currently waiting for the asynchronous filesystem. Dropping a request, completing it, or dropping the queue returns its reservation. Byte accounting uses encoded request size and bounds payloads and paths; fixed per-request overhead is bounded by the request count. A refused close leaves its handle open until session cleanup.

The release security follow-up also applies patches 31–42 and 52:

| # | Patch | Effect |
|---|---|---|
| 31 | Bound Planar images and validate compressed size | At most 8192 pixels per edge; allocate planes and output fallibly after validating the input. |
| 32 | Stream ClearCodec bands | Decode one V-bar at a time without expanding an intermediate object list. |
| 33–34 | Bound pointer decoding and caching | At most 384×384 pixels and the advertised 32 cache slots. |
| 35–37 | Budget Progressive state and stream its blocks | Bound retained contexts/references and decoded tiles; avoid collecting a whole message. |
| 38–41 | Bound ClearCodec working memory and paint work | Fallible image allocation, in-place channel conversion, incremental residual/RLEX/subcodec decoding, row-sized NSCodec buffers, and a cumulative paint budget. |
| 42 | Keep oversized surfaces out of client state | Reject unsupported dimensions before recording them or decoding their content. |
| 52 | Tighten Progressive history and allocation failures | A 512 MiB retained-history budget; fallible pointer and tile-grid buffers with allocation-failure tests. |

Patch 53 releases the native H.264 decoder state and AVC444 frame reservation when an oversized replacement retires a surface.

These limits reject or skip graphics that exceed the client's supported resource budget.
The Progressive history budget supports one 8K or four 4K displays; larger combinations can exceed it.
The limits apply per session, so opening several sessions still adds their memory use.
The focused tests cover boundary acceptance/rejection, cache replacement and cleanup, bounded peak allocations,
and injected allocation failures without a live server.

The release security follow-up also applies patches 43–51 and 53–54:

| # | Patch | Effect |
|---|---|---|
| 43 | Bound H.264 regions | Limit AVC metadata and bound the regions sent to an external decoder. |
| 44 | Budget queued EGFX work | At most 65,536 waiting commands and 512 MiB of retained commands, access units and completed pixels; constant-time completion membership checks. |
| 45–46 | Process messages incrementally and bound frame acknowledgements | Avoid a whole-message vector of decoded commands; acknowledge at most 65,536 frames per message. |
| 47 | Bound browser decoder input | At most 256 pending frames per decoder and 128 MiB of pending access units across decoders. |
| 48 | Close ended streams and bound decoders | At most 32 active/retiring decoders; surface recreation, deletion and reset end streams. |
| 49–50 | Bound picture readbacks | At most 512 MiB of requested pixels in concurrent readbacks; iterative rectangle bounds. |
| 51 | Limit decoder creation rate | Per-surface and aggregate token buckets prevent repeated construction from monopolizing the renderer. |
| 53 | Complete lifecycle and callback budgets | At most 64 concurrent readbacks, 64 Mi pixels per decoded picture, 128 Mi coded pixels retained across asynchronous readbacks and 256 MiB of decoded pixel events before copying to WASM; close retained pictures on failure/close and ignore late callbacks; immediately deliver stream endings without waiting for another frame; keep the fallback canvas sized to its current rectangle. |
| 54 | Integrate the host's decoder policy | A validated public `maxDecoders` option counts active and retiring decoders together; Tabby sets 16. Delta frames cannot construct a decoder; a bounded first-key-frame wait map is cleared on stream endings, failure and close. |

The plugin passes the original decoder object through to IronRDP, including its `endSurfaces` method and statistics.
It no longer evicts surfaces or changes the decoder's private queues and counters. Exceeding a decoder budget ends
that session with an error and allows the plugin's existing reconnect-without-H.264 path; it does not silently evict
an active or retiring stream to admit another. The maximum in patch 48 remains 32 by default for other consumers;
the plugin's configured limit is 16 including retirement.
If all 16 slots are still draining during a reset, admitting a replacement before they finish also reaches the cap
and takes that fallback path; the limit is not a promise of 16 displays plus additional retiring streams.
Readback byte accounting covers requested pixel buffers independently of the full decoded pictures retained during
asynchronous copying. The coded-picture limit is 512 MiB at four bytes per pixel; it is not a total renderer limit.
The picture, output-buffer, Rust event and command budgets are independently additive; bounded temporary copies and
browser decoder internals also consume memory, and limits are per session.
The focused tests use a browser decoder stand-in to cover stalled output, independent streams, cleanup, budget
boundaries and recovery of budget after work completes.

Each patch carries its own tests where IronRDP has a place for them (`ironrdp-testsuite-core`, the patched crate, the
web packages' vitest suites), and CI runs them: the web component's on every change (`ci.yml`), the Rust crates' and
the RDP package's when the series changes and before a release (`ironrdp.yml`), with `ironrdp-web`'s `wasm_bindgen_test`
cases in WebAssembly and IronRDP's Node tests of what a connection sends. The 19 existing
`ironrdp-web` clipboard tests that call JavaScript are excluded by exact name on native Rust targets; their
browser imports cannot run there, and as plain `#[test]` cases the WebAssembly run leaves them out as well. All native-compatible tests run, including upstream's drive-name,
audio, DVC and licensing regressions.

## Patches absorbed by the web release

| Former patches | Source in the release |
|---|---|
| 1, 62, 66 | Ignore late data only for declined or closed dynamic channels ([#2341](https://github.com/Devolutions/IronRDP/pull/2341)). |
| 3 | Dispatch readiness after clipboard initialization ([#2018](https://github.com/Devolutions/IronRDP/pull/2018)). |
| 4, 63 | Correct the audio training reply ([#2294](https://github.com/Devolutions/IronRDP/pull/2294), superseding #2019). |
| 6, 64 | Provide web audio playback ([#2020](https://github.com/Devolutions/IronRDP/pull/2020)). |
| 10 | Decode Progressive SRL streams without requiring extra trailing zeros ([#2134](https://github.com/Devolutions/IronRDP/pull/2134)). |
| 12, 65 | Own clipboard lifecycle per component ([#2345](https://github.com/Devolutions/IronRDP/pull/2345)). Patch 13 still isolates the focused session. |
| 15 (drive names), 60, 68 | Encode drive names as 8-bit characters ([#2342](https://github.com/Devolutions/IronRDP/pull/2342)). Patch 15 still connects the host filesystem to RDPDR. |
| 16 | Chunk static-channel data with the flags selected for the channel ([#2177](https://github.com/Devolutions/IronRDP/pull/2177)). |
| 28 | Select clipboard formats in one pass ([#2343](https://github.com/Devolutions/IronRDP/pull/2343)). |
| 55 | Handle Auto-Detect requests through licensing and finalization ([#2128](https://github.com/Devolutions/IronRDP/pull/2128)). |
| 56, 61 | Redact licensing material in debug formatting ([#2344](https://github.com/Devolutions/IronRDP/pull/2344)). |
| 58 | Preserve the bitmap cache across `ResetGraphics` ([#2011](https://github.com/Devolutions/IronRDP/pull/2011)). |
| 59, 67 | Keep Progressive tile state per surface and test cross-context refinements ([#2117](https://github.com/Devolutions/IronRDP/pull/2117)). The retained graphics patches still account for that state. |

## Working on them

```sh
npm run build:ironrdp            # clone (first time) into .ironrdp/, apply the series, build, copy into vendor/
```

The checkout in `.ironrdp/` is reset to `BASE_COMMIT` on every build. To change the series, work on a branch there
and export it again:

```sh
cd .ironrdp
git checkout -b work "$(cat ../ironrdp/BASE_COMMIT)"
git am ../ironrdp/patches/*.patch
# ...edit, test (as CI does: cargo test --lib --tests -p ironrdp-testsuite-core -p <each crate you change>;
#    npm test in web-client/iron-remote-desktop, and in web-client/iron-remote-desktop-rdp after a build), commit...
rm ../ironrdp/patches/*.patch
git format-patch --no-signature --zero-commit -o ../ironrdp/patches "$(cat ../ironrdp/BASE_COMMIT)"..work
cd .. && npm run build:ironrdp
```

Moving to a newer IronRDP: rebase that branch onto the new commit, drop the patches upstream has merged, update
`BASE_COMMIT`, and export as above.

The build pins IronRDP's Rust toolchain and remaps local paths, so no paths from the build machine end up in the
WebAssembly.

## Reproducing vendor/

The same base commit and patches build to the same files, byte for byte, wherever the checkout is, given the same
tools and **the same kind of machine**. The build fixes the tools it can:

- Rust: the toolchain IronRDP's `rust-toolchain.toml` names, whatever `RUSTUP_TOOLCHAIN` says, and IronRDP's crates as
  its `Cargo.lock` has them (`--locked`).
- wasm-pack 0.15.0, installed with its own lock file when the one on PATH is another version.
- wasm-bindgen at the version IronRDP's `Cargo.lock` names, built with its own lock file into the IronRDP checkout's
  `target/tools`, where wasm-pack takes it from; a marker there (`wasm-bindgen.locked`) says it was built that way, and
  one of the right version without it is built again. (Left to itself, wasm-pack downloads a prebuilt one, unchecked,
  or on an Apple Silicon Mac, where it has none, builds it with cargo from whatever releases of its dependencies are
  newest that day.)
- binaryen's `wasm-opt`, version_117 (wasm-pack 0.15.0's): on an Apple Silicon Mac, the release's `bin/wasm-opt` and
  `lib/libbinaryen.dylib` are downloaded into `target/tools` too, and checked against their SHA-256 before they run.
  They are all that is kept of the release, in a folder of their own that is held to nothing else being in it (also
  when an earlier run left it), since its `bin/` goes ahead on PATH. (wasm-pack would download them without checking.)
- The web packages' dependencies, as their lock files have them (`npm ci`).

Node.js is not among them: the bundles come out the same with Node.js 20, 22 and 26 (checked with 20.18.0, 22.22.2
and 26.8.2), so CI builds with Node.js 22. Its version is in the comments of `vendor/SHA256SUMS`, which no check reads.

Cargo mixes the build machine's platform into what it compiles, so a Linux build of these sources is not the same bytes
as a Mac's. Rebuilt on a Mac from a fresh checkout and an empty target directory, `vendor/` came out identical; with
nothing changed but the platform rustc reported to cargo (aarch64-apple-darwin, made to say x86_64-unknown-linux-gnu),
`ironrdp_web_bg.wasm` and the JavaScript bundle around it came out different. So `vendor/` is built on an Apple Silicon
Mac, and CI rebuilds it on one (`macos-latest`). The build says so when it runs anywhere else.

To confirm a build:

- On your Mac: `npm run build:ironrdp` from a clean checkout, then `node scripts/check-vendor.mjs rebuilt`, which
  compares `vendor/` with the commit as CI does. (`git status vendor/` can show `vendor/SHA256SUMS` changed for its
  comments alone: they name the Node.js and Rust that built it.)
- On a clean machine: **Actions › IronRDP › Run workflow** on the branch. The run's summary lists each file's
  committed and rebuilt SHA-256.

When CI's rebuild differs, the run keeps what it built (`gh run download <run-id> -n vendor-rebuilt`). Compare it with
yours (`cmp`; `git diff --no-index` for the JavaScript); the comments in each `SHA256SUMS` say what built it. Find what
made the difference, and if it is the build rather than the sources (a tool at another version, say), pin it in the
build. Then commit only a build that a maintainer's Mac and CI both make. Never commit CI's `vendor-rebuilt` for a
difference nobody has explained: that is the build CI would vouch for from then on.

## Known advisories

- **rsa 0.10.0-rc.18**, [RUSTSEC-2023-0071](https://rustsec.org/advisories/RUSTSEC-2023-0071) (the Marvin attack):
  its RSA private-key operations take time that depends on their input, so someone who can time many of them on
  inputs of their choosing can recover the key. No fixed release exists. The WebAssembly links it through sspi, picky
  and winscard, for CredSSP's smart-card and PKU2U sign-in. tabby-rdp is not exposed: it never holds an RSA private
  key. The web client signs in with a user name and password only (`Credentials::UsernamePassword` is the only kind
  `ironrdp-web` builds), so the code that would use one never runs. CredSSP binds the sign-in to the server's public key
  with the NTLM or Kerberos session key, not with RSA. RDP licensing uses IronRDP's own public-key code (num-bigint),
  not this crate. Rebuild `vendor/` once IronRDP moves to a fixed release. (`cargo audit` in `.ironrdp/` lists the
  advisories that apply to the lock file; `cargo tree -p ironrdp-web --target wasm32-unknown-unknown -i rsa` shows where
  the crate comes from.)

[MS-RDPEA]: https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-rdpea/
