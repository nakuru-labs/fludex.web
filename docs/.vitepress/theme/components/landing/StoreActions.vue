<!-- docs/.vitepress/theme/components/landing/StoreActions.vue -->
<script setup lang="ts">
import { useAssetStoreStatus } from '../../composables/useAssetStoreStatus'
import { DEMO_URL, STORE_URL } from '../../data/landing'

withDefaults(defineProps<{ location: string; secondaryHref?: string; secondaryText?: string }>(), {
  secondaryHref: DEMO_URL,
  secondaryText: 'Try WebGL Demo',
})

const { handleAssetStoreClick } = useAssetStoreStatus()
</script>

<template>
  <div class="actions">
    <a :href="STORE_URL" target="_blank" rel="noopener" class="actions__primary" :data-cta-location="location" @click="handleAssetStoreClick">Get FludeX on Asset Store</a>
    <a :href="secondaryHref" class="actions__secondary">{{ secondaryText }}</a>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.actions a {
  border-radius: var(--radius-md);
  font-size: 1.0625rem;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  color: var(--color-text-primary);
}

.actions__primary {
  flex: 1 1 250px;
  padding: 15px 22px;
  background: var(--color-accent);
}

.actions__primary:hover {
  background: var(--color-accent-hover);
}

.actions__secondary {
  flex: 1 1 180px;
  padding: 14px 22px;
  border: 1px solid var(--color-border-strong);
}

.actions__secondary:hover {
  border-color: var(--color-accent-light);
}
</style>
