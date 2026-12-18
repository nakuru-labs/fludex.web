<!-- docs/.vitepress/theme/components/landing/EventGlyph.vue -->
<script setup lang="ts">
import type { FrameEvent } from '../../data/framePulse'

defineProps<{ events: FrameEvent[]; big?: boolean }>()
</script>

<template>
  <span v-if="events.length > 1" class="glyph glyph--group" :class="{ 'glyph--big': big }">{{ events.length }}</span>
  <span v-else class="glyph" :class="[`glyph--${events[0].kind}`, { 'glyph--big': big }]" />
</template>

<style scoped>
.glyph {
  display: inline-block;
  flex: none;
}

.glyph--fludex {
  width: 6px;
  height: 6px;
  background: var(--color-event-fludex);
  transform: rotate(45deg);
}

.glyph--fludex.glyph--big {
  width: 9px;
  height: 9px;
}

.glyph--custom {
  width: 8px;
  height: 8px;
  border: 2px solid var(--color-event-custom);
  border-radius: 50%;
  background: var(--color-card);
}

.glyph--custom.glyph--big {
  width: 12px;
  height: 12px;
}

.glyph--group {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  background: #fff;
  color: #000;
  font: 700 9px/12px sans-serif;
  text-align: center;
}

.glyph--group.glyph--big {
  width: 16px;
  height: 16px;
  font: 700 11px/16px sans-serif;
}
</style>
