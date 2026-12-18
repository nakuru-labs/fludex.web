<!-- docs/.vitepress/theme/components/landing/DeviceFacts.vue -->
<script setup lang="ts">
import { DEVICE_FACTS } from '../../data/landing'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section class="lp-block" aria-labelledby="overview-title">
    <SectionTitle
      id="overview-title" label="Overview" first="“What device is that?”" second="Answered."
      lead="The facts you ask a tester for are on one screen."
    />
    <ul class="facts">
      <li v-for="fact in DEVICE_FACTS" :key="fact.title"><strong>{{ fact.title }}</strong><span>{{ fact.text }}</span></li>
    </ul>
  </section>
</template>

<style scoped>
.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.facts li {
  display: flex;
  flex: 1 1 140px;
  flex-direction: column;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--color-card);
}

.facts strong {
  font: 700 1.375rem var(--font-display);
  color: var(--color-link);
}

.facts span {
  font-size: 0.9375rem;
  color: var(--color-text-body);
}
</style>
