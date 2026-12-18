<!-- docs/.vitepress/theme/components/landing/LandingHero.vue -->
<script setup lang="ts">
import { REQUIRED_UNITY } from '../../data/landing'
import FramePulse from './FramePulse.vue'
import StoreActions from './StoreActions.vue'
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__text">
      <h1 id="hero-title"><span class="heading">See why a frame was slow.</span> <span class="accent">Right on the device.</span></h1>
      <p class="hero__lead">FludeX is a debug tool that runs inside your Unity game. It has a frame analyzer, a console, device info and your own cheat controls.</p>
      <StoreActions location="hero" />
      <p class="hero__facts">Unity {{ REQUIRED_UNITY }} or later · Four modules included · No cable, no Editor</p>
    </div>
    <FramePulse class="hero__example" />
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 36px;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-5) 20px var(--space-7);
}

.hero__text {
  display: flex;
  flex: 1 1 320px;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.hero h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 8.4vw, 2.5rem);
  line-height: 1.18;
  letter-spacing: -0.01em;
}

.hero h1 span {
  display: block;
  text-wrap: balance;
}

.hero__lead {
  margin: 0;
  font-size: 1.125rem;
  color: var(--color-text-body);
}

.hero__facts {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text-soft);
}

.hero__example {
  flex: 1 1 320px;
}
</style>
