---
title: Performance Events
description: Markers on the Performance timeline, the events FludeX records, and your own events.
---

# Events

A marker under **Frame Pulse** shows that something happened on a frame. Use it to connect a slow frame with its likely cause. Performance records events while the panel is closed too.

![Frame Pulse with a white marker numbered 2 under the red bar, and the names of the two events above the chart](/performance/timeline-events.png)

| Marker | Meaning |
| --- | --- |
| Pink diamond | An event that FludeX records |
| Blue ring | [Your own event](#track-your-own-events) |
| White square with a number | Several events that are too close to show one by one |

Select a marker to inspect the slowest frame under it. The names appear above the chart. Two names fit there. When there are more, tap **+N** to see the rest. A smaller **Frames per Bar** value moves close markers apart.

## Events that FludeX records

| Name on screen | When it is recorded |
| --- | --- |
| **GC Collect** | You select the **GC Collect** button in Performance. |
| **Unload Assets** | You select the **Unload Assets** button in Performance. |
| **GC** | A garbage collection runs without that button. This includes `GC.Collect()` calls in your game code. With Unity's **Incremental GC**, collections within 15 frames are one event. |
| **Memory Warning** | The operating system reports low memory. |
| **Loaded** + scene name | A scene finishes loading. |
| **Unloaded** + scene name | A scene is unloaded. |
| **Rotated to portrait** / **Rotated to landscape** | The screen turns. The system holds the app while the screen turns, for a fifth of a second or more (on some Android phones for over a second), so the frames are long and their readouts show Blocked. |
| **Resolution changed to** + size | The screen size changes without a turn, for example after `Screen.SetResolution` or a window resize. |
| **Resumed after …** | The app returns, for example after the player leaves it and comes back. The name says how long it was away. The marker is on the first recorded frame after the return. |

The timeline leaves out the time that the app spends paused.

## Track your own events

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

## What a marker does not tell you

A marker shows **when** something happened, not how long it took. It does not prove that the event caused a slow frame.

Work that runs over several frames can slow a later frame than the marked one. **Unload Assets** is marked when you select the button, and a scene is marked when Unity finishes loading it. For your own long work, call `TrackEvent` when it starts and again when it ends.

## See Also

- [Find a Slow Frame](./find-slow-frame) — the whole procedure
- [Selected Frame](./selected-frame) — where the time of the frame went
