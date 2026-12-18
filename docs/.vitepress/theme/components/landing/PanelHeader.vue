<!-- docs/.vitepress/theme/components/landing/PanelHeader.vue -->
<script setup lang="ts">
defineProps<{ title: string; settings?: boolean }>()
</script>

<template>
  <!-- The header of a FludeX panel: every icon has the same box, so they sit on one line. -->
  <div class="header" aria-hidden="true">
    <span class="header__side">
      <svg viewBox="0 0 18 18"><path d="M2 4h14M2 9h14M2 14h14" /></svg>
    </span>
    <span class="header__title">{{ title }}</span>
    <span class="header__side header__side--end">
      <img v-if="settings" src="/console-settings.png" alt="">
      <svg viewBox="0 0 18 18"><path d="M3 3l12 12M15 3 3 15" /></svg>
    </span>
  </div>
</template>

<style scoped>
.header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.header__side {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header__side--end {
  justify-content: flex-end;
}

.header__side svg,
.header__side img {
  display: block;
  width: 16px;
  height: 16px;
}

.header__side svg {
  fill: none;
  stroke: #fff;
  stroke-width: 1.8;
  stroke-linecap: round;
}

.header__title {
  font-size: 0.875rem;
  line-height: 1;
  color: #8a8a90;
}
</style>
