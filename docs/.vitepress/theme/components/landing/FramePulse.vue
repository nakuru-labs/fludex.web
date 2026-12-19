<!-- docs/.vitepress/theme/components/landing/FramePulse.vue -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { SLOW_FRAMES, SEVERE_MS } from '../../data/framePulse'
import { useFramePulse } from '../../composables/useFramePulse'
import FrameDetails from './FrameDetails.vue'
import EventGlyph from './EventGlyph.vue'
import GraphBuddy from '../mascot/GraphBuddy.vue'

const chart = ref<HTMLElement | null>(null)
const { live, chosen, shift, columns, markers, labels, selection, goLive, open, hover, leave } = useFramePulse(chart)

const frame = computed(() => (live.value ? null : SLOW_FRAMES[chosen.value]))
const tiles = SLOW_FRAMES.map((slow, index) => ({ ...slow, index })).sort((a, b) => a.time.localeCompare(b.time))
</script>

<template>
  <figure class="pulse">
    <GraphBuddy class="pulse__buddy" :alert="!!frame" />
    <FrameDetails :frame="frame">
      <template #actions>
        <button v-if="!live" type="button" class="pulse__live" @click="goLive">Go Live ›</button>
      </template>
    </FrameDetails>

    <div class="pulse__plots">
      <div
        v-if="selection" class="pulse__selection" :style="{ left: selection.left }" aria-hidden="true"
      ><span v-if="selection.dot" class="pulse__dot" /></div>
      <span v-for="label in labels" :key="label.text" class="pulse__guide" :style="{ left: label.left }" aria-hidden="true" />

      <div ref="chart" @pointerenter="hover" @pointerleave="leave">
        <div class="pulse__bars" aria-hidden="true">
          <div class="pulse__strip" :style="{ transform: `translateX(calc((100% + 2px) / -30 * ${shift}))` }">
            <span
              v-for="(column, i) in columns" :key="i" class="pulse__column" :class="{ 'pulse__column--slow': column.frame !== null }"
              @click="column.frame !== null && open(column.frame)"
            >
              <span class="pulse__over"><span :class="{ 'pulse__severe': column.severe }" :style="{ height: `${column.over}px` }" /></span>
              <span class="pulse__budget" />
              <span class="pulse__idle"><span :style="{ height: `${column.idle}px` }" /></span>
            </span>
          </div>
        </div>

        <div class="pulse__timeline">
          <span v-for="label in labels" :key="label.text" class="pulse__tick" :style="{ left: label.left }">{{ label.text }}</span>
          <template v-for="marker in markers" :key="marker.column">
            <button
              v-if="marker.frame !== null" type="button" class="pulse__marker" :style="{ left: marker.left }"
              :aria-label="`Event: ${marker.events.map((event) => event.name).join(', ')}`" @click="open(marker.frame)"
            ><EventGlyph :events="marker.events" :big="!live && marker.frame === chosen" /></button>
            <span v-else class="pulse__marker" :style="{ left: marker.left }"><EventGlyph :events="marker.events" /></span>
          </template>
        </div>
      </div>

      <svg class="pulse__memory" aria-hidden="true" viewBox="0 0 300 34" preserveAspectRatio="none">
        <polyline class="pulse__tracked" points="0,13 8,11 90,11 130,8 190,8 240,5 300,5" />
        <polyline class="pulse__heap" points="0,30 40,30 80,27 160,27 200,24 300,24" />
      </svg>
    </div>

    <div class="pulse__legend">
      <span class="pulse__legend-heap">Managed Heap <b>34.5 MiB</b></span>
      <span class="pulse__legend-tracked">Unity Tracked <b>106.1 MiB</b></span>
    </div>

    <div class="pulse__caption">Slowest Frames</div>
    <div class="pulse__tiles">
      <button
        v-for="tile in tiles" :key="tile.time" type="button" class="pulse__tile" :class="{ 'pulse__tile--severe': tile.ms > SEVERE_MS }"
        :aria-pressed="!live && chosen === tile.index" @click="open(tile.index)"
      >{{ tile.ms }} ms<br><span>{{ tile.tile }}</span></button>
    </div>

    <figcaption class="pulse__help">
      <strong>Pick a slow frame. Tap a time to see its name. Tap <em>!</em> to see the likely cause.</strong>
      <span>It works like the Performance screen. The data is an example.</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.pulse__buddy {
  position: absolute;
  top: -51px;
  right: 20px;
}

.pulse {
  position: relative;
  margin: 56px 0 0;
  padding: var(--space-4);
  border-radius: 18px;
  background: var(--color-card);
  min-width: 0;
}

.pulse__live {
  position: relative;
  margin-left: auto;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-link);
  font: 700 0.8125rem var(--font-body);
  white-space: nowrap;
  cursor: pointer;
}

.pulse__live::after {
  content: '';
  position: absolute;
  inset: -12px -4px;
}

.pulse__plots {
  position: relative;
  display: flow-root;
}

/* The selected frame: 1px dots that fade from the timeline to both ends. */
.pulse__selection {
  position: absolute;
  top: 10px;
  z-index: 2;
  width: 1px;
  height: 197px;
  margin-left: -0.5px;
  pointer-events: none;
}

.pulse__selection::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(#fff 0 1px, transparent 1px 4px);
  -webkit-mask-image: linear-gradient(transparent, #000 132px, transparent);
  mask-image: linear-gradient(transparent, #000 132px, transparent);
}

.pulse__dot {
  position: absolute;
  top: 129px;
  left: -2.5px;
  width: 6px;
  height: 6px;
  border-radius: 3px;
  background: #fff;
}

.pulse__guide {
  position: absolute;
  top: 12px;
  width: 1px;
  height: 195px;
  pointer-events: none;
  background: repeating-linear-gradient(var(--color-guide) 0 3px, transparent 3px 7px);
}

.pulse__bars {
  margin: 10px 0;
  overflow: hidden;
}

.pulse__strip {
  display: flex;
  gap: 2px;
}

.pulse__column {
  display: block;
  flex: 0 0 calc((100% - 58px) / 30);
}

.pulse__column--slow {
  cursor: pointer;
}

.pulse__over {
  display: flex;
  align-items: flex-end;
  height: 66px;
}

.pulse__over span,
.pulse__idle span {
  display: block;
  width: 100%;
}

.pulse__over span {
  background: var(--color-over-budget);
}

.pulse__over span.pulse__severe {
  background: var(--color-severe);
}

.pulse__budget {
  display: block;
  height: 1px;
  background: #8d8aa6;
}

.pulse__idle {
  display: block;
  height: 44px;
}

.pulse__idle span {
  background: var(--color-idle);
}

.pulse__timeline {
  position: relative;
  height: 36px;
  margin-bottom: 6px;
  overflow-x: clip;
}

.pulse__timeline::before {
  content: '';
  position: absolute;
  top: 11px;
  right: 0;
  left: 0;
  height: 1px;
  background: var(--color-guide);
}

.pulse__tick {
  position: absolute;
  top: 22px;
  transform: translateX(-50%);
  font: 0.625rem var(--font-mono);
  color: var(--color-text-soft);
}

.pulse__marker {
  position: absolute;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 22px;
  margin-left: -12px;
  padding: 0;
  border: 0;
  background: transparent;
}

button.pulse__marker {
  cursor: pointer;
}

button.pulse__marker::after {
  content: '';
  position: absolute;
  inset: -11px -2px;
}

.pulse__memory {
  display: block;
  width: 100%;
  height: 34px;
  fill: none;
  stroke-width: 2;
}

.pulse__tracked { stroke: var(--color-memory-tracked); }
.pulse__heap { stroke: var(--color-memory-heap); }

.pulse__legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) 14px;
  font-size: 0.8125rem;
  color: var(--color-text-soft);
}

.pulse__legend b {
  color: #fff;
}

.pulse__legend span::before {
  content: '■ ';
}

.pulse__legend-heap::before { color: var(--color-memory-heap); }
.pulse__legend-tracked::before { color: var(--color-memory-tracked); }

.pulse__caption {
  margin: 14px 0 6px;
  font-size: 0.8125rem;
  color: var(--color-text-soft);
}

.pulse__tiles {
  display: flex;
  gap: var(--space-2);
}

.pulse__tile {
  flex: 1;
  min-height: 52px;
  border: 2px solid transparent;
  border-radius: 8px;
  background: var(--color-over-budget);
  color: #000;
  font: 700 0.9375rem/1.3 var(--font-body);
  cursor: pointer;
}

.pulse__tile span {
  font: 400 0.8125rem var(--font-mono);
}

.pulse__tile--severe {
  background: var(--color-severe);
}

.pulse__tile[aria-pressed='true'] {
  border-color: #fff;
}

.pulse__help {
  display: flex;
  flex-direction: column;
  margin-top: var(--space-3);
}

.pulse__help em {
  font-style: normal;
  color: var(--color-over-budget);
}

.pulse__help span {
  font-size: 0.8125rem;
  color: var(--color-text-soft);
}
</style>
