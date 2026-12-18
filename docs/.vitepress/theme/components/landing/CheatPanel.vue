<!-- docs/.vitepress/theme/components/landing/CheatPanel.vue -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import SectionTitle from './SectionTitle.vue'

const godMode = ref(false)
const speed = ref(3)
const health = ref(40)
const speedText = computed(() => Number(speed.value).toFixed(1))
</script>

<template>
  <section class="lp-block" aria-labelledby="playground-title">
    <SectionTitle
      id="playground-title" label="Playground" first="A cheat menu." second="In a few lines of C#."
      lead="Try it: flip the switch and drag the slider. Your game values change with them."
    />
    <div class="cheats">
      <div class="cheats__side">
        <div class="cheats__panel" role="group" aria-label="Example cheat panel">
          <div class="cheats__bar" aria-hidden="true"><span>☰</span><span class="cheats__screen">PLAYGROUND</span><span>✕</span></div>
          <div class="cheats__tabs" aria-hidden="true"><span>Player</span></div>
          <div class="cheats__caption">CHEATS</div>
          <div class="cheats__card">
            <div class="cheats__rows">
              <button type="button" class="cheats__toggle" role="switch" :aria-checked="godMode" @click="godMode = !godMode">
                <span>God mode</span><span class="cheats__track"><span /></span>
              </button>
              <div class="cheats__slider">
                <label for="cheat-speed">Speed</label><output for="cheat-speed">{{ speedText }}</output>
                <input id="cheat-speed" v-model.number="speed" type="range" min="0" max="10" step="0.5" :style="{ '--filled': `${speed * 10}%` }">
              </div>
            </div>
            <button type="button" class="cheats__heal" @click="health = 100">Heal</button>
          </div>
          <div class="cheats__description">Debug-only player toggles</div>
        </div>
        <div class="cheats__game" aria-live="polite">
          <div class="cheats__comment">// your game, right now</div>
          <div>GodMode = <b>{{ godMode }}</b></div>
          <div>Speed = <b>{{ speedText }}</b></div>
          <div>Health = <b>{{ health }}</b></div>
        </div>
      </div>
      <pre class="cheats__code" tabindex="0" aria-label="C# example"><code>AddWidget(Widget.<i>Create</i>()
  .<i>WithTitle</i>(<em>"CHEATS"</em>)
  .<i>WithDescription</i>(<em>"Debug-only player toggles"</em>)
  .<i>WithToggle</i>(<em>"God mode"</em>, () => settings.GodMode)
  .<i>WithSliderFloat</i>(<em>"Speed"</em>, () => settings.Speed, 0f, 10f, 0.5f)
  .<i>WithButton</i>(<em>"Heal"</em>, ButtonType.Positive, Heal)
  .<i>Build</i>());</code></pre>
    </div>
  </section>
</template>

<style scoped>
.cheats {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 20px;
}

.cheats__side {
  flex: 1 1 300px;
  min-width: 0;
}

.cheats__panel {
  padding: 14px 14px 18px;
  border: 1px solid #3a3550;
  border-radius: 22px;
  background: #000;
  box-shadow: 0 24px 70px #6b5ce755;
}

.cheats__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  font-size: 1.25rem;
}

.cheats__screen {
  font-size: 0.875rem;
  color: #8a8a90;
}

.cheats__tabs {
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 1px solid #2a2a2e;
}

.cheats__tabs span {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 9px;
  background: var(--color-toggle-on);
  font-size: 0.875rem;
}

.cheats__caption,
.cheats__description {
  font-size: 0.75rem;
  color: #8a8a90;
  margin-left: 14px;
}

.cheats__caption {
  margin-bottom: 8px;
}

.cheats__description {
  margin-top: 10px;
}

.cheats__card {
  overflow: hidden;
  border-radius: 14px;
  background: #1d1d1f;
}

.cheats__rows {
  padding: 0 14px;
}

.cheats__toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 52px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #fff;
  font: 400 0.9375rem var(--font-body);
  cursor: pointer;
}

.cheats__track {
  display: block;
  width: 44px;
  height: 26px;
  padding: 4px;
  border-radius: 13px;
  background: #2f2f33;
  transition: background-color 200ms ease;
}

.cheats__track span {
  display: block;
  width: 18px;
  height: 18px;
  border-radius: 9px;
  background: #b8b8bb;
  transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1), background-color 200ms ease;
}

.cheats__toggle[aria-checked='true'] .cheats__track {
  background: var(--color-toggle-on);
}

.cheats__toggle[aria-checked='true'] .cheats__track span {
  transform: translateX(18px);
  background: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .cheats__track,
  .cheats__track span {
    transition: none;
  }
}

.cheats__slider {
  display: grid;
  grid-template-columns: 1fr auto;
  padding: 12px 0 8px;
  border-top: 1px solid #333337;
  font-size: 0.9375rem;
}

.cheats__slider output {
  color: #8a8a90;
}

.cheats__slider input {
  grid-column: 1 / -1;
  width: 100%;
  height: 36px;
  margin: 0;
  background: transparent;
  -webkit-appearance: none;
  appearance: none;
}

.cheats__slider input::-webkit-slider-runnable-track {
  height: 1px;
  background: linear-gradient(90deg, var(--color-toggle-on) var(--filled), #303034 var(--filled));
}

.cheats__slider input::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  margin-top: -7.5px;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.cheats__slider input::-moz-range-track {
  height: 1px;
  background: #303034;
}

.cheats__slider input::-moz-range-progress {
  height: 1px;
  background: var(--color-toggle-on);
}

.cheats__slider input::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border: 0;
  border-radius: 8px;
  background: #fff;
}

.cheats__heal {
  display: block;
  width: 100%;
  min-height: 48px;
  border: 0;
  background: var(--color-positive);
  color: #fff;
  font: 700 0.9375rem var(--font-body);
  cursor: pointer;
}

.cheats__game {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #0f1a12;
  color: #9be59b;
  font: 0.8125rem/1.7 var(--font-mono);
}

.cheats__comment {
  color: #8d8b99;
}

.cheats__code {
  flex: 1 1 520px;
  min-width: 0;
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: #0b0b0e;
  color: var(--color-text-heading);
  font: 0.75rem/1.8 var(--font-mono);
}

.cheats__code i {
  font-style: normal;
  color: #8fd3ff;
}

.cheats__code em {
  font-style: normal;
  color: #9be59b;
}
</style>
