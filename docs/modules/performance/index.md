---
title: Performance Module
description: Find frames that exceed the target time and check memory use in a running Unity game.
---

# Performance Module

Use Performance to find slow frames while you test your game. A slow frame takes more time than the game allows for one frame. Performance records frame times and memory use while the FludeX panel is closed.

## Open Performance

Performance 1.0.0 requires Unity 2022.3 or later and FludeX Core 1.10.0 or later. Its package name is `com.nakuru.fludex.module.performance`.

1. Make sure the project includes the Performance package.
2. Enter Play Mode or run a build on your test device.
3. Open the FludeX panel.
4. Open the menu at the top left.
5. Select **Performance**.

## Find a slow frame

Use this procedure when an action in the game causes a visible delay.

1. Close the FludeX panel.
2. Do the action that causes the delay. For example, open the inventory after you enter a level.
3. Open **Performance** soon after you see the delay. The default history keeps up to one minute.
4. Select a tile in **Slowest Frames** to inspect one of the slowest frames in the history. To find a different frame, drag **Frame Pulse** or the memory chart to the time of the delay. Then select a bar in **Frame Pulse**.
5. Read the total frame time above the graph. The blue chip shows measured script time. The green chip shows measured render time on the CPU. A dash shows that the measurement is unavailable.
6. Check the memory lines at the same time. Record the device, the game action, the session time, and the frame time in your test report.
7. Select **Go Live** to return to the latest frames.

**Example.** Your game targets 60 FPS. Its frame budget is approximately 16.7 ms. The frame you select took 34.6 ms. It exceeded the budget by approximately 18 ms. Use the script and render times to decide which part to examine first in the Unity Profiler.

## Read the screen

### Frame Summary

![Frame Summary with 60 FPS, 91.9% of frames within budget, and 11 hitches](/performance/frame-summary.png)

**Frame Rate** shows the current FPS. **Frames within budget** shows the percentage of frames that met the budget during the session. **Hitches this session** counts frames that took at least 50% more time than their budget. A brief delay can occur even when the FPS value looks steady.

### Frame Pulse and memory

![Frame Pulse with amber and red bars above the budget line, purple wait bars below, and two memory lines](/performance/frame-pulse.png)

The horizontal line shows the frame budget. Amber to red bars above the line show how far frames exceed the budget. The color changes toward red as frame time increases. Purple bars show the time Unity spent waiting for the next frame, when this measurement is available.

The budget line makes delays easy to find. Frames that meet the target draw no bars above it. At 60 FPS, a bar can grow to the height for 50 ms. Select the bar to read the full frame time.

The charts use one time scale. When you drag one chart, both charts move. **History** means you are viewing earlier data. Performance continues to record new data while you view history.

**Managed Heap** shows the memory that managed objects use. **Unity Tracked** shows the memory that Unity allocators use. In Play Mode and Device Simulator, the values can include memory from the Unity Editor. For device readings, run a build on the test device.

### Slowest Frames

![Five Slowest Frames tiles with frame durations and session times from the last 30 seconds](/performance/slowest-frames.png)

Each tile shows a frame time and the time when the frame occurred. The panel shows up to five of the longest frames over budget in the available history. The tiles appear in time order. Select a tile to find that frame on the shared timeline.

## Check memory after an action

1. Open **Performance** on the test device.
2. Record **Managed Heap** and **Unity Tracked** before the test.
3. Do the action you want to test.
4. Check which memory values change and when they change.
5. To test memory cleanup, select **GC Collect** or **Unload Assets**.
6. Find the action marker on the shared timeline. Amber shows **GC Collect**. Green shows **Unload Assets**.
7. Compare the readings before and after the marker. Check **Frame Pulse** for a delay near the marker.

The marker shows when you request the action. Unity can unload assets over several frames. A change in memory and a delay at the same time are a starting point for further checks.

## Set the history and chart range

Open the gear icon in Performance to change these settings.

| Setting | What it does |
| --- | --- |
| **History Length** | Keeps 10 seconds, 30 seconds, or 1 minute of recent data. The default is 1 minute. |
| **Time Shown** | Sets how much time both charts show. The default is 3 seconds. With a time range, each bar shows the longest frame over budget in a short time slice. Select **Frames** to show one frame per bar. |
| **Show Wait Time** | Shows measured wait time below the budget line. Turn it off to see only frames over budget. |

## Try the sample

1. In Unity, open **Package Manager**.
2. Select the Performance package.
3. In **Samples**, import **Performance Stress Test**.
4. Open the **FludeX Performance Stress Test** scene.
5. Enter Play Mode. Performance opens automatically.

The sample adds short frame delays and changes memory use. Use it to practice finding and selecting a slow frame.

See the [Performance changelog](./changelog) for version changes.
