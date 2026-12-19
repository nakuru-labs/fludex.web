<!-- docs/.vitepress/theme/components/mascot/ToggleBuddy.vue -->
<!-- A mascot sketch made from the two toggles of the logo. A tap flips them. -->
<script setup lang="ts">
import { ref } from 'vue'
import SantaHat from './SantaHat.vue'

const flipped = ref(false)
</script>

<template>
  <button type="button" class="buddy" :class="{ 'buddy--flipped': flipped }" :aria-pressed="flipped" aria-label="Flip the FludeX buddy" @click="flipped = !flipped">
    <svg viewBox="0 0 80 84" aria-hidden="true">
      <rect class="buddy__top" x="4" y="4" width="72" height="34" rx="17" />
      <rect class="buddy__bottom" x="4" y="42" width="72" height="34" rx="17" />
      <g class="buddy__knob buddy__knob--top">
        <circle cx="59" cy="21" r="13" fill="#141414" />
        <g class="buddy__eye"><circle cx="59" cy="21" r="7" fill="#fff" /><circle cx="60.5" cy="21" r="3.2" fill="#141414" /></g>
      </g>
      <g class="buddy__knob buddy__knob--bottom">
        <circle cx="21" cy="59" r="13" fill="#141414" />
        <g class="buddy__eye"><circle cx="21" cy="59" r="7" fill="#fff" /><circle cx="22.5" cy="59" r="3.2" fill="#141414" /></g>
      </g>
      <SantaHat />
      <path d="M30 80 h-9 M50 80 h9" stroke="#8876e2" stroke-width="5" stroke-linecap="round" />
    </svg>
  </button>
</template>

<style scoped>
.buddy {
  width: 80px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.buddy svg { display: block; overflow: visible; }
.buddy__top { fill: var(--color-accent); }
.buddy__bottom { fill: #e8e4ff; }
.buddy--flipped .buddy__knob--top { transform: translateX(-38px); }
.buddy--flipped .buddy__knob--bottom { transform: translateX(38px); }

@media (prefers-reduced-motion: no-preference) {
  .buddy svg { animation: buddy-bob 2.8s ease-in-out infinite; }
  .buddy__knob { transition: transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1); }
  .buddy__eye { animation: buddy-blink 4.5s infinite; transform-box: fill-box; transform-origin: center; }
}

@keyframes buddy-bob { 50% { transform: translateY(-5px); } }
@keyframes buddy-blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(0.1); } }
</style>
