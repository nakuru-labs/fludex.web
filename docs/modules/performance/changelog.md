---
title: Performance Changelog
description: Version changes for the FludeX Performance module.
---

# Performance Module — Changelog

## 1.0.0 {#_1-0-0}

Requires [FludeX Core 1.10.0](../../core/changelog#_1-10-0) or later.

### Added

- **Frame Summary** shows the current FPS, the percentage of frames within budget, and the session hitch count.
- **Frame Pulse** and memory use share a timeline. Performance records data while the panel is closed or you view history.
- **Slowest Frames** shows up to five of the longest frames over budget in the available history. Select a tile to inspect the frame.
- The selected frame shows its total time, measured script time, and measured CPU render time.
- **GC Collect** and **Unload Assets** add markers to the timeline.
- Settings control how much history Performance keeps and how much time the charts show. They also control the wait time display.
- The **Performance Stress Test** sample shows how the charts respond to frame delays and changes in memory use.

See the [Performance guide](./) for test procedures.
