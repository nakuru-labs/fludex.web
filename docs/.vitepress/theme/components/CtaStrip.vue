<!-- docs/.vitepress/theme/components/CtaStrip.vue -->
<script setup lang="ts">
import SectionTitle from './landing/SectionTitle.vue'
import StoreActions from './landing/StoreActions.vue'
import ToggleBuddy from './mascot/ToggleBuddy.vue'
</script>

<template>
  <section class="cta" aria-labelledby="cta-title">
    <ToggleBuddy class="cta__buddy" />
    <SectionTitle id="cta-title" first="Catch the next hitch" second="on the device." />
    <StoreActions location="cta_strip" class="cta__actions" />
  </section>
</template>

<style scoped>
.cta {
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-7) 20px var(--space-8);
  text-align: center;
}

.cta__buddy {
  margin: 0 auto var(--space-4);
}

.cta__actions {
  justify-content: center;
  max-width: 520px;
  margin: 0 auto;
}
</style>
