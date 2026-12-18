// docs/.vitepress/theme/composables/useLogStream.ts
import { nextTick, onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { LEVELS, LOG_LINES, type LogLevel, type LogLine } from '../data/consoleExample'

export interface StreamLine extends LogLine {
  id: number
}

const MS_PER_LINE = 2600
const KEPT_LINES = 30
// How long the list holds still after the visitor opens a line.
const MS_TO_READ = 12000
// The line the server renders as selected: an error with a stack trace.
const FIRST_SELECTED = 4

const toSeconds = (time: string) => time.split(':').reduce((total, part) => total * 60 + Number(part), 0)
const toTime = (seconds: number) =>
  `${String(Math.floor(seconds / 60) % 60).padStart(2, '0')}:${(seconds % 60).toFixed(3).padStart(6, '0')}`

/** The example console: new logs arrive in a loop and wait while the visitor reads one. */
export function useLogStream(root: Ref<HTMLElement | null>, list: Ref<HTMLElement | null>) {
  const lines = ref<StreamLine[]>(LOG_LINES.map((line, id) => ({ ...line, id })))
  const selected = ref<StreamLine>(lines.value[FIRST_SELECTED])
  const hidden = ref<LogLevel[]>([])
  const added = ref<Record<LogLevel, number>>({ info: 0, warn: 0, error: 0 })

  let timer = 0
  let reading = 0
  let visible = false
  let hovered = false
  let moving = false
  let observer: IntersectionObserver | null = null

  async function showNewest(behavior: ScrollBehavior): Promise<void> {
    await nextTick()
    list.value?.scrollTo({ top: list.value.scrollHeight, behavior })
  }

  function arrive(): void {
    const last = lines.value[lines.value.length - 1]
    const id = last.id + 1
    const source = LOG_LINES[id % LOG_LINES.length]
    const time = toTime(toSeconds(last.time) + 1.3 + (id % 3) * 0.4)
    lines.value = [...lines.value, { ...source, id, time }].slice(-KEPT_LINES)
    added.value[source.level] += 1
    showNewest('smooth')
  }

  function update(): void {
    const wanted = moving && !reading && visible && !hovered
    if (wanted && !timer) timer = window.setInterval(arrive, MS_PER_LINE)
    if (!wanted && timer) {
      window.clearInterval(timer)
      timer = 0
    }
  }

  function open(line: StreamLine): void {
    selected.value = line
    window.clearTimeout(reading)
    reading = window.setTimeout(() => {
      reading = 0
      update()
    }, MS_TO_READ)
    update()
  }

  function toggle(level: LogLevel): void {
    hidden.value = hidden.value.includes(level) ? hidden.value.filter((item) => item !== level) : [...hidden.value, level]
    showNewest('auto')
  }

  // A mouse over the list holds it still, so a line is easy to click.
  function hover(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return
    hovered = true
    update()
  }

  function leave(): void {
    hovered = false
    update()
  }

  // "999+" stays as it is; the other counters grow with the new lines.
  function count(level: LogLevel): string {
    const start = LEVELS.find((item) => item.level === level)!.count
    return start.endsWith('+') ? start : String(Number(start) + added.value[level])
  }

  onMounted(() => {
    moving = 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!moving || !root.value) return
    observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      update()
    })
    observer.observe(root.value)
  })

  onBeforeUnmount(() => {
    moving = false
    window.clearTimeout(reading)
    update()
    observer?.disconnect()
  })

  return { lines, selected, hidden, open, toggle, hover, leave, count }
}
