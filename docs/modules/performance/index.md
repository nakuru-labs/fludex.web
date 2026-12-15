---
title: Performance Module
description: Find frames that exceed the target time, see which events happened on them, and check memory use in a running Unity game.
---

# Performance Module

Use Performance to find slow frames while you test your game. A slow frame takes more time than the game allows for one frame. Performance records frame times, memory use and [events](#events-on-the-timeline) while the FludeX panel is closed.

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
3. Open **Performance** soon after you see the delay. The default history keeps up to 30 seconds.
4. Select a tile in **Slowest Frames** to inspect one of the slowest frames in the history. To find a different frame, drag **Frame Pulse** or the memory chart to the time of the delay. Then select a bar in **Frame Pulse**.
5. Read the total frame time above the graph. Next to it are the two categories that took the most time in that frame, largest first. Blue is measured script time, green is measured render time on the CPU, and purple is how long the main thread waited, in its frame limiter or for the display, up to the headroom the budget leaves. Pink is UI time. Grey chips carry their name: Physics, Animation, Audio, Particles or GC (garbage collection, taken out of the script time when it ran inside a script), and a category with no time is not shown. Tap a chip to see its name and time. **Others** holds the rest of the frame. Tap it to see the categories that are not shown, Display wait (the part of the wait for the display or the GPU that is beyond the budget), Blocked (the main thread held by the system, for example for about 0.2 s while the screen rotates, which is not a problem of your app), and Unmeasured, the time no timer explains. Others is hidden when what it would hold fits as chips. Script time and the engine categories are available in development builds only.
6. Check whether a marker sits under the bar. Its name appears above the chart. See [Events on the timeline](#events-on-the-timeline).
7. Check the memory lines at the same time. Record the device, the game action, the session time, and the frame time in your test report.
8. Select **Go Live** to return to the latest frames.

**Example.** Your game targets 60 FPS. Its frame budget is approximately 16.7 ms. The frame you select took 34.6 ms. It exceeded the budget by approximately 18 ms. Use the script and render times to decide which part to examine first in the Unity Profiler.

## Read the screen

### Frame Summary

![Frame Summary with 60 FPS, 91.9% of frames within budget, and 11 hitches](/performance/frame-summary.png)

**Frame Rate** shows the current FPS. **Frames within budget** shows the percentage of frames that met the budget during the session. A frame up to 5% over the budget still counts as met, because timers jitter. **Hitches this session** counts frames that took at least 50% more time than their budget. A brief delay can occur even when the FPS value looks steady.

### Frame Pulse and memory

![Frame Pulse with amber and red bars above the budget line, purple wait bars below, event markers, and two memory lines](/performance/frame-pulse.png)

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
6. Find the action marker, a pink diamond, on the shared timeline. Select it to read **GC Collect** or **Unload Assets** above the chart.
7. Compare the readings before and after the marker. Check **Frame Pulse** for a delay near the marker.

The marker shows when you request the action. Unity can unload assets over several frames. A change in memory and a delay at the same time are a starting point for further checks.

## Events on the timeline

A marker under **Frame Pulse** shows that something happened on a frame. Use it to connect a slow frame with its likely cause. Performance records events while the panel is closed too.

![Frame Pulse with a white marker numbered 2 under the red bar, and the names Wave 13 and Auto GC above the chart](/performance/timeline-events.png)

| Marker | Meaning |
| --- | --- |
| Pink diamond | An event that FludeX records |
| Blue ring | [Your own event](#track-your-own-events) |
| White square with a number | Several events that are too close to show one by one |

Select a marker to inspect the slowest frame under it. The names appear above the chart. Two names fit there. When there are more, tap **+N** to see the rest. A smaller **Frames per Bar** value moves close markers apart.

### Events that FludeX records

| Name on screen | When it is recorded |
| --- | --- |
| **GC Collect** | You select the **GC Collect** button in Performance. |
| **Unload Assets** | You select the **Unload Assets** button in Performance. |
| **Auto GC** | A garbage collection runs without that button. This includes `GC.Collect()` calls in your game code. With Unity's **Incremental GC**, collections within 15 frames are one event. |
| **Memory Warning** | The operating system reports low memory. |
| **Loaded** + scene name | A scene finishes loading. |
| **Unloaded** + scene name | A scene is unloaded. |
| **Rotated to portrait** / **Rotated to landscape** | The screen turns. The system holds the app for about a fifth of a second, so that frame is long and its readout shows Blocked. |
| **Resumed after …** | The app returns, for example after the player leaves it and comes back. The name says how long it was away. The marker is on the first recorded frame after the return. |

The timeline leaves out the time that the app spends paused.

### Track your own events

Call `TrackEvent` to mark a moment in your game, such as a boss that appears or a level that starts.

```csharp
using Nakuru.Fludex;

FludeX.Instance.Performance()?.TrackEvent("Boss spawned");
```

You can also call `TrackEvent` on the module.

```csharp
using Nakuru.Fludex;
using Nakuru.Fludex.Modules.Performance;

if (FludeX.Instance.TryGetModule<FludexPerformanceModule>(out var performance))
    performance.TrackEvent("Boss spawned");
```

If your code uses an assembly definition, add references to `Nakuru.FludeX` and `Nakuru.FludeX.Module.Performance`.

- Call `TrackEvent` from the main thread. A call from another thread is ignored and logs a warning.
- `Performance()` returns the module, or `null` before FludeX is initialized and when the Performance module is off. Call it with `?.`.
- An event that you track right after `Initialize()` appears on the first recorded frame.
- Performance keeps the latest 1024 events. Do not call `TrackEvent` on every frame.

### What a marker does not tell you

A marker shows **when** something happened, not how long it took. It does not prove that the event caused a slow frame.

Work that runs over several frames can slow a later frame than the marked one. **Unload Assets** is marked when you select the button, and a scene is marked when Unity finishes loading it. For your own long work, call `TrackEvent` when it starts and again when it ends.

## Set the history and chart range

Open the gear icon in Performance to change these settings. To set the defaults for your project, use the Performance page of the [Editor Settings window](../../core/editor-settings).

| Setting | What it does |
| --- | --- |
| **History Length** | Sets how far you can browse back beyond what the charts show: 10 seconds, 30 seconds, or 1 minute. The default is 30 seconds. |
| **Frames per Bar** | Sets how many frames one bar holds: 1, 2, 4, 8, 16 or 32 (default 2). A bar shows the longest frame over budget among them. A wider screen shows more bars, up to the history length. |
| **Show Wait Time** | Shows measured wait time below the budget line. Turn it off to see only frames over budget. |

## Try the sample

1. In Unity, open **Package Manager**.
2. Select the Performance package.
3. In **Samples**, import **Performance Stress Test**.
4. Open the **FludeX Performance Stress Test** scene.
5. Enter Play Mode. Performance opens automatically.

The sample adds short frame delays and changes memory use. Use it to practice finding and selecting a slow frame.

See the [Performance changelog](./changelog) for version changes.
