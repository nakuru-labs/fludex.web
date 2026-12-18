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
- The [selected frame](./features/selected-frame) shows its total time, its two largest categories (scripts, CPU rendering, idle, UI, physics, animation, audio, particles or garbage collection) and Others, which opens the rest.
- A [**!** mark](./features/selected-frame#what-held-the-frame) tells what likely held a frame over budget: CPU work, a wait for the GPU or the display, or the system.
- Script and engine times are measured in release builds too. UI time is separate in development builds and the Editor.
- Wide-screen layouts for landscape phones and upright tablets.
- **GC Collect** and **Unload Assets** actions, with markers on the timeline.
- [Timeline events](./features/events) for automatic garbage collections, memory warnings, scene loads and unloads, and screen rotation, a new screen size, and returning to the app with how long it was away.
- `FludeX.Instance.Performance()?.TrackEvent(name)` puts [your own events](./features/events#track-your-own-events) on the timeline. You can also call `TrackEvent` on `FludexPerformanceModule`.
- Settings control how much history Performance keeps and how much time the charts show. They also control the idle time display. You can set project defaults for them in the Editor Settings window.
- The **Performance Stress Test** sample shows how the charts respond to frame delays and changes in memory use.

See the [Performance guide](./) for test procedures.
