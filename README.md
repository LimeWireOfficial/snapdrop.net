# snapdrop.net

Source code of the client served at [snapdrop.net](https://snapdrop.net) — exactly the files the site serves, updated automatically on every deploy.

Snapdrop sends files directly between devices with WebRTC. Files picked for a direct transfer travel peer-to-peer and do not pass through our servers. Optional share links (when the other device is not online) upload the chosen files to a link service; direct transfers never leave the devices.

## Origins

snapdrop.net is based on [Snapdrop](https://github.com/SnapDrop/snapdrop) by Robin Linus and contributors, licensed under the GNU General Public License v3.0. This repository is distributed under the same license — see [LICENSE](LICENSE).

Copyright (C) 2025-2026 snapdrop.net. Based on Snapdrop © Robin Linus and contributors.

## Running your own copy

The pairing (signaling) server is not part of this repository and only accepts connections from snapdrop.net. To run your own copy you need your own signaling server — for example, the server from the original Snapdrop project.

## Support

Questions: the [support page on snapdrop.net](https://snapdrop.net/support/). Issues are disabled in this repository.
