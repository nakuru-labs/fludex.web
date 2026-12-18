<!-- docs/.vitepress/theme/components/landing/FrameDetails.vue -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { BUDGET_MS, SEVERE_MS, type SlowFrame, type TimeChip } from '../../data/framePulse'
import EventGlyph from './EventGlyph.vue'

const props = defineProps<{ frame: SlowFrame | null }>()

// Which popover is open: a chip name, 'others', 'cause' or none.
const open = ref<string | null>(null)
const toggle = (key: string) => (open.value = open.value === key ? null : key)
watch(() => props.frame, () => (open.value = null))

const rest = computed(() => (props.frame?.others.reduce((sum, chip) => sum + chip.ms, 0) ?? 0).toFixed(1))
const label = (chip: TimeChip) => (chip.tone === 'other' ? `${chip.name} ${chip.ms} ms` : `${chip.ms} ms`)
</script>

<template>
  <div class="details" @keydown.esc="open = null">
    <div class="details__header">
      <span>{{ frame ? 'History' : 'Live' }}</span>
      <span class="details__budget">Target 60 FPS · {{ BUDGET_MS }} ms</span>
      <button
        v-if="frame" type="button" class="details__cause" :class="{ 'details__cause--severe': frame.ms > SEVERE_MS }"
        :aria-expanded="open === 'cause'" aria-label="Why was this frame slow?" @click="toggle('cause')"
      ><span>!</span></button>
      <slot name="actions" />
      <div v-if="frame && open === 'cause'" class="details__popover details__popover--right">
        <div>{{ frame.cause }}</div>
        <div class="details__muted">{{ frame.causeMs }} of {{ frame.ms }} ms · budget {{ BUDGET_MS }} ms</div>
      </div>
    </div>

    <div class="details__body" aria-live="polite">
      <template v-if="frame">
        <div class="details__chips">
          <span class="details__time">{{ frame.time }} · {{ frame.ms }} ms</span>
          <button
            v-for="chip in frame.chips" :key="chip.name" type="button" class="chip" :class="`chip--${chip.tone}`"
            :aria-expanded="open === chip.name" :aria-label="`${chip.name} ${chip.ms} ms`" @click="toggle(chip.name)"
          >{{ chip.ms }} ms</button>
          <button type="button" class="chip chip--rest" :aria-expanded="open === 'others'" :aria-label="`Others ${rest} ms`" @click="toggle('others')">
            Others {{ rest }} ms ▾
          </button>
          <template v-for="chip in frame.chips" :key="chip.name">
            <div v-if="open === chip.name" class="details__popover">{{ chip.name }} {{ chip.ms }} ms</div>
          </template>
          <div v-if="open === 'others'" class="details__popover details__popover--right">
            <div v-for="chip in frame.others" :key="chip.name"><span class="chip" :class="`chip--${chip.tone}`">{{ label(chip) }}</span></div>
          </div>
        </div>
        <div class="details__events">
          <span v-for="event in frame.events" :key="event.name" class="details__event">
            <EventGlyph :events="[event]" />{{ event.name }}
          </span>
        </div>
      </template>
      <div v-else class="details__hint">Tap a slow frame to read it.</div>
    </div>
  </div>
</template>

<style scoped>
.details__header {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  min-height: 28px;
  font-size: 0.8125rem;
  color: var(--color-text-soft);
}

.details__budget {
  white-space: nowrap;
}

.details__cause {
  width: 44px;
  height: 44px;
  margin: -10px -8px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.details__cause span {
  display: inline-block;
  width: 18px;
  height: 18px;
  border-radius: 9px;
  background: var(--color-over-budget);
  color: #000;
  font: 700 12px/18px sans-serif;
}

.details__cause--severe span {
  background: var(--color-severe);
}

.details__body {
  min-height: 48px;
  margin-top: var(--space-1);
}

.details__chips {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
  font: 0.6875rem var(--font-mono);
  color: var(--color-text-soft);
}

.details__time {
  white-space: nowrap;
}

.chip {
  position: relative;
  display: inline-block;
  padding: 0 7px;
  border: 1px solid transparent;
  border-radius: 11px;
  font: 0.6875rem/18px var(--font-mono);
  white-space: nowrap;
  color: #fff;
}

button.chip {
  cursor: pointer;
}

/* A larger touch area than the chip itself. */
button.chip::after {
  content: '';
  position: absolute;
  inset: -12px -2px;
}

.chip--scripts { background: var(--color-chip-scripts); }
.chip--rendering { background: var(--color-chip-rendering); }
.chip--gc { background: var(--color-over-budget); color: #000; }
.chip--other { background: var(--color-chip-other); }
.chip--rest { border-color: #fff; background: transparent; }

.details__popover {
  position: absolute;
  top: 30px;
  left: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  max-width: 260px;
  padding: var(--space-2) var(--space-3);
  border: 1px solid #44444e;
  border-radius: 12px;
  background: #2c2c32;
  box-shadow: 0 10px 28px #000a;
  color: #fff;
  font: 0.8125rem var(--font-mono);
}

.details__popover--right {
  right: 0;
  left: auto;
}

.details__muted {
  color: var(--color-text-soft);
}

.details__events {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: 18px;
  margin-top: 6px;
  font-size: 0.6875rem;
}

.details__event {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.details__hint {
  font-size: 0.8125rem;
  line-height: 48px;
  color: var(--color-text-soft);
}
</style>
