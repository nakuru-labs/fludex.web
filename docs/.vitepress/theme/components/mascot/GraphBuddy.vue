<!-- docs/.vitepress/theme/components/mascot/GraphBuddy.vue -->
<!-- The mascot on the frame chart, made from the logo toggles. It sleeps while the chart runs and wakes on a chosen frame or a tap. -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import SantaHat from './SantaHat.vue'

const props = defineProps<{ alert: boolean }>()

const tapped = ref(false)
const flipped = computed(() => props.alert !== tapped.value)
const asleep = computed(() => !props.alert && !tapped.value)
</script>

<template>
  <button
    type="button" class="graph-buddy" :class="{ 'graph-buddy--flipped': flipped, 'graph-buddy--alert': alert }"
    aria-label="Flip the FludeX buddy" :aria-pressed="tapped" @click="tapped = !tapped"
  >
    <svg viewBox="0 0 80 84" aria-hidden="true">
      <rect class="top" x="4" y="4" width="72" height="34" rx="17" />
      <rect class="bottom" x="4" y="42" width="72" height="34" rx="17" />
      <g v-for="eye in [{ name: 'top', cx: 59, cy: 21 }, { name: 'bottom', cx: 21, cy: 59 }]" :key="eye.name" class="knob" :class="`knob--${eye.name}`">
        <circle class="socket" :cx="eye.cx" :cy="eye.cy" r="13" />
        <path v-if="asleep" class="lid" :d="`M${eye.cx - 7} ${eye.cy} q7 6 14 0`" />
        <g v-else class="eye">
          <circle class="white" :cx="eye.cx" :cy="eye.cy" r="7.5" />
          <circle class="pupil" :cx="eye.cx + 1" :cy="eye.cy + 1" r="3.4" />
        </g>
      </g>
      <SantaHat />
      <path class="feet" d="M30 80 h-9 M50 80 h9" />
      <g v-if="asleep" class="sleep"><text x="78" y="8">z</text><text x="86" y="-4">z</text></g>
    </svg>
  </button>
</template>

<style scoped>
.graph-buddy {
  width: 52px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

svg { display: block; overflow: visible; }
.top { fill: var(--color-accent); transition: fill 0.2s; }
.bottom { fill: var(--color-text-heading); }
.socket, .pupil { fill: #141414; }
.white { fill: #fff; }
.lid { fill: none; stroke: #fff; stroke-width: 2.5; stroke-linecap: round; }
.feet { stroke: #8876e2; stroke-width: 5; stroke-linecap: round; }
.sleep text { font: 700 14px var(--font-display); fill: var(--color-text-soft); }

.graph-buddy--alert .top { fill: var(--color-severe); }
.graph-buddy--flipped .knob--top { transform: translateX(-38px); }
.graph-buddy--flipped .knob--bottom { transform: translateX(38px); }

.eye { transform-box: fill-box; transform-origin: center; }

@media (prefers-reduced-motion: no-preference) {
  svg { animation: bob 2.8s ease-in-out infinite; }
  .knob { transition: transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1); }
  .eye { animation: blink 4.5s infinite; }
  .sleep { animation: doze 2.8s ease-in-out infinite; }
  .graph-buddy--alert svg { animation: jump 0.45s ease-out; }
}

@keyframes bob { 50% { transform: translateY(-2px); } }
@keyframes blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(0.1); } }
@keyframes doze { 0% { opacity: 0; transform: translateY(4px); } 50% { opacity: 1; } 100% { opacity: 0; transform: translateY(-6px); } }
@keyframes jump { 40% { transform: translateY(-9px); } }
</style>
