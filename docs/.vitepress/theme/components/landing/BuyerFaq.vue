<!-- docs/.vitepress/theme/components/landing/BuyerFaq.vue -->
<script setup lang="ts">
import { QUESTIONS } from '../../data/landing'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section class="lp-block lp-block--text" aria-labelledby="faq-title">
    <SectionTitle id="faq-title" first="Before" second="you buy." />
    <details v-for="item in QUESTIONS" :key="item.question" class="faq">
      <summary>{{ item.question }}</summary>
      <p>{{ item.answer }}</p>
    </details>
  </section>
</template>

<style scoped>
.faq {
  border-bottom: 1px solid var(--color-border);
}

.faq summary {
  min-height: 48px;
  padding: 14px 0;
  font-size: 1.0625rem;
  font-weight: 700;
  cursor: pointer;
}

.faq p {
  margin: 0 0 14px;
  color: var(--color-text-body);
}
</style>
