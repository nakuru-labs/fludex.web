<!-- docs/.vitepress/theme/components/landing/QuickStart.vue -->
<script setup lang="ts">
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section class="lp-block lp-block--text" aria-labelledby="start-title">
    <SectionTitle id="start-title" first="In your game." second="In three steps." />
    <ol class="steps">
      <li>Import FludeX from the Asset Store.</li>
      <li>Initialize it once:<pre><code>FludeX.Instance.Initialize();</code></pre></li>
      <li>Make a build and open the panel with the on-screen trigger.</li>
    </ol>
    <a href="/guide/quick-start" class="steps__more">Read the quick start →</a>
  </section>
</template>

<style scoped>
.steps {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding-left: 22px;
  list-style: decimal;
  font-size: 1.125rem;
}

.steps pre {
  margin: 8px 0 0;
  padding: 14px;
  overflow-x: auto;
  border-radius: var(--radius-md);
  background: #000;
  font: 0.875rem var(--font-mono);
}

.steps__more {
  display: inline-block;
  padding: 14px 0;
  font-weight: 700;
  color: var(--color-amber);
  text-decoration: none;
}

.steps__more:hover {
  text-decoration: underline;
}
</style>
