---
title: Performance Selected Frame
description: Read where the time of one frame went and what likely held it.
---

# Selected Frame

Select a bar in **Frame Pulse** or a tile in **Slowest Frames**. The readout shows the session time, the total frame time, then the two categories that took the most time, largest first, and **Others** with the rest. Tap a chip to see its name and time.

| Chip | Time |
| --- | --- |
| Blue | **Scripts** |
| Green | **Render**: rendering on the CPU. A release build names it **Render + UI**. |
| Purple | **Idle**: the time the main thread had to spare |
| Pink | **UI**. Development builds and the Editor only. |
| Orange | **GC** (garbage collection) |
| Grey, with a name | **Physics**, **Animation**, **Audio** or **Particles** |

**Others** opens the categories that are not shown, **Display wait** (the wait in a frame over its budget) and **Unmeasured** (the time no timer explains). A frame that the system held, for example while the screen rotates, shows that time as **Blocked**.

All categories are time on the main thread. Work on other threads, and the GPU, shows only as a wait.

Script and engine categories are measured in release builds too. A release build cannot measure UI drawing, so UI counts as rendering there. To see how much of it is UI, check a development build. A platform that gives no time for a collection shows no GC chip.

## What held the frame

When a selected frame is over budget and the timers show why, a **!** appears beside the target frame rate. Tap it to read a sentence that starts with "Likely": CPU work (and its kind, when one kind holds at least half of it), a wait for the GPU or the display, or the system. It does not tell a GPU wait from a display wait. When the timers do not explain the frame, there is no mark.

## See Also

- [Events](./events) — what happened on the frame
- [Find a Slow Frame](./find-slow-frame) — the whole procedure
