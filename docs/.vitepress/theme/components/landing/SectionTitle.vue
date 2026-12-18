<!-- docs/.vitepress/theme/components/landing/SectionTitle.vue -->
<script setup lang="ts">
defineProps<{ id: string; first: string; second: string; label?: string; lead?: string }>()
</script>

<template>
  <p v-if="label" class="lp-label">{{ label }}</p>
  <h2 :id="id" class="lp-title"><span class="accent">{{ first }}</span> <span class="heading">{{ second }}</span></h2>
  <p v-if="lead" class="lp-lead">{{ lead }}</p>
</template>
