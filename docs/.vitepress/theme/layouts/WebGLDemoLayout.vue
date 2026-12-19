<!-- docs/.vitepress/theme/layouts/WebGLDemoLayout.vue -->
<script setup lang="ts">
import SiteHeader from '../components/SiteHeader.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SectionTitle from '../components/landing/SectionTitle.vue'
import StoreActions from '../components/landing/StoreActions.vue'
import { DEMO_MODULES, DEMO_STEPS } from '../data/landing'
import '../styles/landing.css'
</script>

<template>
  <div class="landing">
    <SiteHeader />
    <main>
      <section class="demo-intro" aria-labelledby="demo-title">
        <p class="lp-label">WebGL demo</p>
        <h1 id="demo-title"><span class="accent">A live Unity scene.</span> <span class="heading">FludeX on top of it.</span></h1>
        <p class="lp-lead">The orbits are a small test game. Make it stutter, then use FludeX to find the slow frame.</p>
      </section>

      <ol class="demo-steps">
        <li v-for="(step, index) in DEMO_STEPS" :key="step.title" class="demo-card">
          <span class="demo-steps__number" aria-hidden="true">{{ index + 1 }}</span>
          <h2>{{ step.title }}</h2>
          <p>{{ step.text }}</p>
        </li>
      </ol>

      <div class="demo-stage">
        <div class="demo-player">
          <iframe src="/webgl/index.html" class="demo-iframe" allowfullscreen title="FludeX WebGL Demo" />
        </div>
        <p class="demo-note">The freeze is made on purpose. The exceptions and error alerts are simulated by the Console sample. A browser is not a phone, so frame times here differ from a device build.</p>
      </div>

      <section class="lp-block" aria-labelledby="demo-modules">
        <SectionTitle id="demo-modules" first="Inside the panel." second="Four modules and widget examples." />
        <ul class="demo-modules">
          <li v-for="module in DEMO_MODULES" :key="module.title" class="demo-card">
            <h3>{{ module.title }}</h3>
            <p>{{ module.text }}</p>
          </li>
        </ul>
        <p class="demo-note">Long-tap and drag the FludeX button to move it. In Console, select a log and press Ctrl+C or Cmd+C to copy it.</p>
        <StoreActions class="demo-actions" location="demo" secondary-href="/guide/" secondary-text="Read the docs" />
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.demo-intro {
  max-width: 760px;
  margin: 0 auto;
  padding: var(--space-7) 20px var(--space-5);
  text-align: center;
}

.demo-intro h1 {
  margin: 0 0 var(--space-3);
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 7vw, 2.75rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.demo-intro h1 span {
  display: block;
  text-wrap: balance;
}

.demo-intro .lp-lead {
  margin: 0;
}

.demo-steps,
.demo-modules {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.demo-steps {
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  max-width: var(--content-width);
  margin: 0 auto;
  padding: 0 20px;
}

.demo-modules {
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
}

.demo-card {
  padding: 18px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-card);
}

.demo-card h2,
.demo-card h3 {
  margin: 0 0 6px;
  font-family: var(--font-display);
  font-size: 1.125rem;
  color: var(--color-text-heading);
}

.demo-card p {
  margin: 0;
  color: var(--color-text-body);
}

.demo-steps__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-bottom: 10px;
  border-radius: 50%;
  background: var(--color-accent);
  font-weight: 700;
  color: var(--color-text-primary);
}

.demo-stage {
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-6) 20px 0;
}

.demo-player {
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  aspect-ratio: 16 / 9;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.6);
}

.demo-iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: none;
}

.demo-note {
  margin: 12px 0 0;
  font-size: 0.9375rem;
  color: var(--color-text-soft);
  text-align: center;
}

.demo-actions {
  justify-content: center;
  max-width: 560px;
  margin: 24px auto 0;
}

/* The scene has a portrait layout: a 16:9 window is too small to tap on a phone. */
@media (max-width: 640px) {
  .demo-player {
    aspect-ratio: 9 / 16;
    max-height: 80vh;
    width: 100%;
  }
}
</style>
