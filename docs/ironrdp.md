[← README](../README.md)

# IronRDP and upstream contributions

tabby-rdp bundles IronRDP's web client, a Rust RDP implementation compiled to WebAssembly and loaded by a web
component. The 0.7.0 beta uses the November 23, 2026 web release, with upstream EGFX graphics and audio playback.
Tabby's patch series adds microphone and shared-folder integration, focused and view-only clipboard behavior,
host keyboard routing, browser H.264 decoding and resource limits.

The [patch inventory](../ironrdp/README.md#patches-absorbed-by-the-web-release) maps the release to the patches
it absorbs. CI [rebuilds the bundle](../ironrdp/README.md#reproducing-vendor) and verifies the files against the
committed build before publication.
