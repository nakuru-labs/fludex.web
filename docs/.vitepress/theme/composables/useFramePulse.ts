// docs/.vitepress/theme/composables/useFramePulse.ts
import { computed, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import {
  COLUMNS, LOOP_COLUMNS, MS_PER_COLUMN, SHOWN_COLUMNS, SLOW_FRAMES, TIMELINE_MARKERS, TIME_LABELS,
} from '../data/framePulse'

// Position of a column, counted from the left edge of the chart.
function relative(column: number, position: number): number {
  const at = (((column - position) % LOOP_COLUMNS) + LOOP_COLUMNS) % LOOP_COLUMNS
  return at > LOOP_COLUMNS - 1 ? at - LOOP_COLUMNS : at
}

const percent = (at: number) => `${((at + 0.5) / SHOWN_COLUMNS) * 100}%`

/** State of the Frame Pulse illustration: it runs live until the visitor opens a frame. */
export function useFramePulse(chart: Ref<HTMLElement | null>) {
  // The server renders the first slow frame, so the page reads well without script or motion.
  const live = ref(false)
  const chosen = ref(0)
  const position = ref(0)

  let request = 0
  let last = 0
  let visible = true
  let hovered = false
  let observer: IntersectionObserver | null = null

  function tick(now: number): void {
    request = 0
    if (!live.value || !visible || hovered) return
    if (last) position.value = (position.value + Math.min(now - last, 100) / MS_PER_COLUMN) % LOOP_COLUMNS
    last = now
    request = requestAnimationFrame(tick)
  }

  function run(): void {
    last = 0
    if (!request && live.value && visible && !hovered) request = requestAnimationFrame(tick)
  }

  function goLive(): void {
    live.value = true
    run()
  }

  function open(frame: number): void {
    live.value = false
    chosen.value = frame
    position.value = Math.round(position.value) % LOOP_COLUMNS
    if (relative(SLOW_FRAMES[frame].column, position.value) >= SHOWN_COLUMNS) position.value = 0
  }

  // A mouse over the chart holds it still, so a bar is easy to click.
  function hover(event: PointerEvent): void {
    if (event.pointerType === 'mouse') hovered = true
  }

  function leave(): void {
    hovered = false
    run()
  }

  const start = computed(() => Math.floor(position.value))
  const shift = computed(() => position.value - start.value)
  const columns = computed(() =>
    Array.from({ length: SHOWN_COLUMNS + 1 }, (_, i) => COLUMNS[(start.value + i) % LOOP_COLUMNS]))

  const place = <T extends { column: number }>(items: T[]) =>
    items
      .map((item) => ({ ...item, at: relative(item.column, position.value) }))
      .filter((item) => item.at < SHOWN_COLUMNS)
      .map((item) => ({ ...item, left: percent(item.at) }))

  const markers = computed(() => place(TIMELINE_MARKERS))
  const labels = computed(() => place(TIME_LABELS))
  const selection = computed(() => {
    if (live.value) return null
    const at = relative(SLOW_FRAMES[chosen.value].column, position.value)
    return at < SHOWN_COLUMNS
      // A marker at the frame grows instead of showing the dot.
      ? { left: percent(at), dot: !TIMELINE_MARKERS.some((marker) => marker.frame === chosen.value) }
      : null
  })

  onMounted(() => {
    if (chart.value && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting
        run()
      })
      observer.observe(chart.value)
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) goLive()
  })

  onBeforeUnmount(() => {
    live.value = false
    cancelAnimationFrame(request)
    observer?.disconnect()
  })

  return { live, chosen, shift, columns, markers, labels, selection, goLive, open, hover, leave }
}
