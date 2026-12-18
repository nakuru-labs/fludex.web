---
title: Performance Read the Screen
description: What Frame Summary, Frame Pulse, the memory lines and Slowest Frames show.
---

# Read the Screen

## Frame Summary

![Frame Summary with 60 FPS, 91.9% of frames within budget, and 11 hitches](/performance/frame-summary.png)

- **Frame Rate** shows the current FPS.
- **Frames within budget** shows the percentage of frames that met the budget during the session. A frame up to 5% over the budget still counts as met, because timers jitter.
- **Hitches this session** counts frames that took at least 50% more time than their budget.

A brief delay can occur even when the FPS value looks steady.

## Frame Pulse and memory

![Frame Pulse with amber and red bars above the budget line, purple idle bars below, event markers, and two memory lines](/performance/frame-pulse.png)

- The horizontal line is the **budget line**. It shows the frame budget.
- **Amber to red bars** above the line show how far frames exceed the budget. The color changes toward red as frame time increases.
- **Purple bars** show the time the main thread had to spare, when this measurement is available.

The budget line makes delays easy to find. Frames that meet the target draw no bars above it. At 60 FPS, a bar can grow to the height for 50 ms. Select a bar to read the full frame time.

The charts use one time scale. When you drag one chart, both charts move. **History** means you are viewing earlier data. Performance continues to record new data while you view history.

- **Managed Heap** shows the memory that managed objects use.
- **Unity Tracked** shows the memory that Unity allocators use.

In Play Mode and Device Simulator, the values can include memory from the Unity Editor. For device readings, run a build on the test device.

## Slowest Frames

![Five Slowest Frames tiles with frame durations and session times from the last 30 seconds](/performance/slowest-frames.png)

Each tile shows a frame time and the time when the frame occurred. The panel shows up to five of the longest frames over budget in the available history. The tiles appear in time order. Select a tile to find that frame on the shared timeline.

## See Also

- [Selected Frame](./selected-frame) — what the readout of one frame says
- [Settings](./settings) — change the history length and the bars
