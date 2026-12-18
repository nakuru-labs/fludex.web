---
title: Performance Memory
description: Check memory use before and after an action in a running Unity game.
---

# Memory

1. Open **Performance** on the test device.
2. Record **Managed Heap** and **Unity Tracked** before the test.
3. Do the action you want to test.
4. Check which memory values change and when they change.
5. To test memory cleanup, select **GC Collect** or **Unload Assets**.
6. Find the action marker, a pink diamond, on the shared timeline. Select it to read **GC Collect** or **Unload Assets** above the chart.
7. Compare the readings before and after the marker. Check **Frame Pulse** for a delay near the marker.

The marker shows when you request the action. Unity can unload assets over several frames. A change in memory and a delay at the same time are a starting point for further checks.

## See Also

- [Read the Screen](./screen#frame-pulse-and-memory) — what the memory lines show
- [Events](./events) — the markers on the timeline
