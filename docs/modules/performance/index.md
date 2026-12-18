---
title: Performance Module
description: Find frames that exceed the target time, see which events happened on them, and check memory use in a running Unity game.
---

# Performance Module

Use Performance to find slow frames while you test your game. A slow frame takes more time than the game allows for one frame. Performance records frame times, memory use and [events](./features/events) while the FludeX panel is closed.

## Open Performance

Performance 1.0.0 requires Unity 2022.3 or later and FludeX Core 1.10.0 or later. Its package name is `com.nakuru.fludex.module.performance`.

1. Make sure the project includes the Performance package.
2. Enter Play Mode or run a build on your test device.
3. Open the FludeX panel.
4. Open the menu at the top left.
5. Select **Performance**.

## Topics

| Topic | Read it to |
| --- | --- |
| [Find a Slow Frame](./features/find-slow-frame) | Trace a visible delay to one frame |
| [Read the Screen](./features/screen) | Understand the summary, the charts and the tiles |
| [Selected Frame](./features/selected-frame) | See where the time of one frame went |
| [Events](./features/events) | Use the timeline markers and add your own |
| [Memory](./features/memory) | Check memory before and after an action |
| [Settings](./features/settings) | Change the history length and the chart |

## Try the sample

1. In Unity, open **Package Manager**.
2. Select the Performance package.
3. In **Samples**, import **Performance Stress Test**.
4. Open the **FludeX Performance Stress Test** scene.
5. Enter Play Mode. Performance opens automatically.

The sample adds short frame delays and changes memory use. Use it to practice finding and selecting a slow frame.

See the [Performance changelog](./changelog) for version changes.
