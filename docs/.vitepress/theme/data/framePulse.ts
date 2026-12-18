// docs/.vitepress/theme/data/framePulse.ts
// Example data for the Frame Pulse illustration on the landing page.

export type ChipTone = 'scripts' | 'rendering' | 'gc' | 'other'
export type EventKind = 'fludex' | 'custom'

export interface FrameEvent {
  kind: EventKind
  name: string
}

export interface TimeChip {
  tone: ChipTone
  name: string
  ms: number
}

export interface SlowFrame {
  column: number
  time: string
  tile: string
  ms: number
  events: FrameEvent[]
  chips: TimeChip[]
  others: TimeChip[]
  cause: string
  causeMs: number
}

export interface TimelineMarker {
  column: number
  events: FrameEvent[]
  /** Index in SLOW_FRAMES when the marker belongs to a frame the visitor can open. */
  frame: number | null
}

export interface Column {
  over: number
  idle: number
  frame: number | null
  severe: boolean
}

export const BUDGET_MS = 16.7
export const SEVERE_MS = 33.4
export const SHOWN_COLUMNS = 30
export const LOOP_COLUMNS = 40
export const MS_PER_COLUMN = 600

export const SLOW_FRAMES: SlowFrame[] = [
  {
    column: 17, time: '1:08.14', tile: '1:08', ms: 34.6, events: [],
    chips: [{ tone: 'scripts', name: 'Scripts', ms: 21.4 }, { tone: 'rendering', name: 'Render + UI', ms: 7.9 }],
    others: [{ tone: 'other', name: 'Physics', ms: 2.4 }, { tone: 'other', name: 'Animation', ms: 1.3 }, { tone: 'other', name: 'Unmeasured', ms: 1.6 }],
    cause: 'Likely scripts slowed this frame.', causeMs: 21.4,
  },
  {
    column: 23, time: '1:11.52', tile: '1:11', ms: 42.4, events: [{ kind: 'fludex', name: 'GC' }],
    chips: [{ tone: 'gc', name: 'GC', ms: 22.6 }, { tone: 'scripts', name: 'Scripts', ms: 11.4 }],
    others: [{ tone: 'rendering', name: 'Render + UI', ms: 5.0 }, { tone: 'other', name: 'Unmeasured', ms: 3.4 }],
    cause: 'Likely garbage collection slowed this frame.', causeMs: 22.6,
  },
  {
    column: 9, time: '1:04.30', tile: '1:04', ms: 27.3, events: [{ kind: 'fludex', name: 'Loaded Arena' }, { kind: 'custom', name: 'Wave 3' }],
    chips: [{ tone: 'scripts', name: 'Scripts', ms: 14.8 }, { tone: 'rendering', name: 'Render + UI', ms: 7.6 }],
    others: [{ tone: 'other', name: 'Physics', ms: 3.1 }, { tone: 'other', name: 'Unmeasured', ms: 1.8 }],
    cause: 'Likely scripts slowed this frame.', causeMs: 14.8,
  },
]

export const TIMELINE_MARKERS: TimelineMarker[] = [
  ...SLOW_FRAMES.flatMap((frame, index) => (frame.events.length ? [{ column: frame.column, events: frame.events, frame: index }] : [])),
  { column: 3, events: [{ kind: 'fludex', name: 'GC Collect' }], frame: null },
  { column: 13, events: [{ kind: 'custom', name: 'Boss spawned' }], frame: null },
  { column: 31, events: [{ kind: 'fludex', name: 'GC Collect' }], frame: null },
  { column: 36, events: [{ kind: 'custom', name: 'Checkpoint' }], frame: null },
]

export const TIME_LABELS = [
  { column: 1, text: '1:00' },
  { column: 20.5, text: '1:10' },
]

// Frames that are over budget but that the illustration has no details for.
const EXTRA_SLOW: Record<number, number> = { 4: 20.5, 33: 24 }
// Fixed heights, so the server and the browser draw the same bars.
const IDLE = [39, 40, 42, 35, 41, 38, 35, 37, 36, 34, 40, 42, 37, 41, 39, 36, 38, 35, 40, 42]

export const COLUMNS: Column[] = Array.from({ length: LOOP_COLUMNS }, (_, column) => {
  const index = SLOW_FRAMES.findIndex((frame) => frame.column === column)
  const ms = index >= 0 ? SLOW_FRAMES[index].ms : (EXTRA_SLOW[column] ?? BUDGET_MS)
  const over = Math.max(0, Math.round((ms - BUDGET_MS) * 2.4))
  return {
    over,
    idle: over ? 0 : IDLE[column % IDLE.length],
    frame: index >= 0 ? index : null,
    severe: ms > SEVERE_MS,
  }
})
