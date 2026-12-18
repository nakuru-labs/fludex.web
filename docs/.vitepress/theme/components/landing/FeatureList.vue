<!-- docs/.vitepress/theme/components/landing/FeatureList.vue -->
<script setup lang="ts">
import { FEATURES } from '../../data/landing'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section class="lp-block lp-block--text" aria-labelledby="fit-title">
    <SectionTitle id="fit-title" first="Made to fit" second="your project." />
    <ul class="features">
      <li v-for="feature in FEATURES" :key="feature.title"><strong>{{ feature.title }}</strong><span>{{ feature.text }}</span></li>
    </ul>
  </section>
</template>

<style scoped>
.features {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 1.0625rem;
}

.features li {
  display: flex;
  flex-direction: column;
  padding: 14px 0;
  border-top: 1px solid var(--color-border);
}

.features span {
  color: var(--color-text-body);
}
</style>
