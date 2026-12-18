---
title: Performance Find a Slow Frame
description: Find the frame that caused a visible delay in a running Unity game.
---

# Find a Slow Frame

Use this procedure when an action in the game causes a visible delay.

1. Close the FludeX panel.
2. Do the action that causes the delay. For example, open the inventory after you enter a level.
3. Open **Performance** soon after you see the delay. The default history keeps up to 30 seconds.
4. Select a tile in **Slowest Frames** to inspect one of the slowest frames in the history. To find a different frame, drag **Frame Pulse** or the memory chart to the time of the delay. Then select a bar in **Frame Pulse**.
5. Read the total frame time above the graph. Next to it are the two categories that took the most time in that frame. See [Selected Frame](./selected-frame).
6. Check whether a marker sits under the bar. Its name appears above the chart. See [Events](./events).
7. Check the memory lines at the same time. Record the device, the game action, the session time, and the frame time in your test report.
8. Select **Go Live** to return to the latest frames.

**Example.** Your game targets 60 FPS. Its frame budget is approximately 16.7 ms. The frame you select took 34.6 ms. It exceeded the budget by approximately 18 ms. Use the categories to decide which part to examine first in the Unity Profiler.

## See Also

- [Selected Frame](./selected-frame) — what the readout of one frame says
- [Events](./events) — the markers under the chart
