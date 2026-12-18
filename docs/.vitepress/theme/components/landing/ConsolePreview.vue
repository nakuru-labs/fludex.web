<!-- docs/.vitepress/theme/components/landing/ConsolePreview.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { useLogStream } from '../../composables/useLogStream'
import { LEVELS, LOG_LINES } from '../../data/consoleExample'
import SectionTitle from './SectionTitle.vue'

const root = ref<HTMLElement | null>(null)
const list = ref<HTMLElement | null>(null)
const { lines, selected, hidden, live, open, goLive, toggle, hover, leave, count } = useLogStream(root, list)
</script>

<template>
  <section class="lp-block lp-block--narrow" aria-labelledby="console-title">
    <SectionTitle
      id="console-title" label="Console" first="The bug is on the tester's phone." second="So is the log."
      lead="Logs arrive while you watch. Tap a line to stop and read its stack trace. Tap a counter to hide that level."
    />
    <div ref="root" class="console" role="group" aria-label="Example console">
      <div class="console__bar" aria-hidden="true"><span>☰</span><span class="console__screen">CONSOLE</span><span>⚙︎ &nbsp;✕</span></div>
      <div ref="list" class="console__list" @pointerenter="hover" @pointerleave="leave">
        <button
          v-for="line in lines" v-show="!hidden.includes(line.level)" :key="line.id"
          type="button" class="console__line" :class="{ 'console__line--even': line.id % 2 === 0, 'console__line--new': line.id >= LOG_LINES.length }"
          :aria-pressed="selected.id === line.id" @click="open(line)"
        >
          <span class="console__level" :class="`level--${line.level}`" />
          <span class="console__text">
            <span class="console__message"><span class="console__tag" :class="line.tagColor && `console__tag--${line.tagColor}`">{{ line.tag }}</span>{{ line.text }}</span>
            <span class="console__source">↳ Game.{{ line.source }}</span>
          </span>
          <span v-if="line.repeats" class="console__repeats">{{ line.repeats }}</span>
        </button>
      </div>
      <div class="console__handle" aria-hidden="true"><span /></div>
      <div class="console__tools">
        <span class="console__tool" aria-hidden="true">
          <svg viewBox="0 0 16 16"><path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4" /></svg>
        </span>
        <span class="console__tool" aria-hidden="true">
          <svg viewBox="0 0 16 16"><path d="M8 1v4M5.5 3.5 8 6l2.5-2.5M8 15v-4M5.5 12.5 8 10l2.5 2.5M2 8h12" /></svg>
        </span>
        <span class="console__search" aria-hidden="true">⌕ Search…</span>
        <button
          v-for="item in LEVELS" :key="item.level" type="button" class="console__counter"
          :aria-pressed="!hidden.includes(item.level)" :aria-label="`${item.title}: ${count(item.level)}`" @click="toggle(item.level)"
        ><i :class="`level--${item.level}`">!</i>{{ count(item.level) }}</button>
      </div>
      <div class="console__detail" aria-live="polite">
        <div class="console__stamp">
          [{{ selected.time }}] <span>{{ selected.tag }}</span>
          <button v-if="!live" type="button" class="console__resume" @click="goLive">Go Live ›</button>
        </div>
        <div>{{ selected.text }}</div>
        <div class="console__trace">--- Stack Trace ---<br>Game.{{ selected.source }}<br>UnityEngine.SetupCoroutine.InvokeMoveNext(…)</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.console {
  max-width: 380px;
  margin: 0 auto;
  padding: 10px 0 14px;
  overflow: hidden;
  border: 1px solid #3a3550;
  border-radius: 24px;
  background: #000;
  box-shadow: 0 24px 70px #6b5ce740;
}

.console__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 14px 10px;
  font-size: 1.1875rem;
}

.console__screen {
  margin-left: 26px;
  font-size: 0.875rem;
  color: #8a8a90;
}

.console__list {
  height: 296px;
  overflow: hidden;
}

.console__line {
  display: flex;
  align-items: stretch;
  gap: 7px;
  width: 100%;
  padding: 3px 6px 3px 2px;
  border: 0;
  background: #000;
  color: #fff;
  font: 400 0.78rem/1.5 var(--font-body);
  text-align: left;
  cursor: pointer;
}

.console__line--even {
  background: #19191b;
}

.console__line[aria-pressed='true'] {
  background: #5e48de;
}

.console__line--new {
  animation: console-arrive 400ms ease;
}

@keyframes console-arrive {
  from { opacity: 0; }
}

.console__resume {
  float: right;
  padding: 0 0 8px 12px;
  border: 0;
  background: transparent;
  color: var(--color-link);
  font: 700 0.8125rem var(--font-body);
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .console__line--new {
    animation: none;
  }
}

.console__level {
  flex: none;
  width: 4px;
  border-radius: 2px;
}

.level--info { background: var(--color-log-info); }
.level--warn { background: var(--color-log-warning); }
.level--error { background: var(--color-severe); }

.console__text {
  flex: 1;
  min-width: 0;
}

.console__message,
.console__source {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.console__source {
  font-size: 0.625rem;
  color: #9a9aa0;
}

.console__line[aria-pressed='true'] .console__source {
  color: #e8e4ff;
}

.console__tag {
  margin-right: 6px;
  padding: 1px 6px;
  border-radius: 7px;
  background: #2c2c2f;
  font: 600 0.5625rem var(--font-mono);
}

.console__tag--violet { background: #6d5bb8; }
.console__tag--blue { background: #3b6c9e; }

.console__repeats {
  flex: none;
  align-self: center;
  width: 18px;
  height: 18px;
  border-radius: 9px;
  background: #333338;
  font-size: 0.625rem;
  line-height: 18px;
  text-align: center;
}

.console__handle {
  height: 0;
  margin: 6px 0 10px;
  border-top: 1px solid #2a2a2e;
  text-align: center;
}

.console__handle span {
  display: inline-block;
  width: 40px;
  height: 4px;
  margin-top: -2px;
  border-radius: 2px;
  background: #fff;
  vertical-align: top;
}

.console__tools {
  display: flex;
  gap: 1px;
  padding: 0 6px;
}

.console__tools > :first-child {
  border-radius: var(--radius-md) 0 0 var(--radius-md);
}

.console__tools > :last-child {
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}

.console__tool,
.console__search {
  display: flex;
  align-items: center;
  height: 44px;
  background: #1d1d1f;
}

.console__tool {
  flex: none;
  justify-content: center;
  width: 36px;
}

.console__tool svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: #fff;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.console__search {
  flex: 1;
  min-width: 0;
  padding-left: 8px;
  overflow: hidden;
  font-size: 0.75rem;
  color: #8a8a90;
  white-space: nowrap;
}

.console__counter {
  flex: none;
  height: 44px;
  padding: 0 7px;
  border: 0;
  background: #2c2c2f;
  color: #fff;
  font: 400 0.75rem var(--font-body);
  white-space: nowrap;
  cursor: pointer;
}

.console__counter[aria-pressed='false'] {
  background: #222224;
  color: #8a8a90;
}

.console__counter[aria-pressed='false'] i {
  opacity: 0.5;
}

.console__counter i {
  display: inline-block;
  width: 13px;
  height: 13px;
  margin-right: 4px;
  border-radius: 7px;
  color: #000;
  font: 700 9px/13px sans-serif;
  text-align: center;
}

.console__detail {
  min-height: 150px;
  margin-top: 10px;
  padding: 10px 10px 0;
  border-top: 1px solid #2a2a2e;
  font-size: 0.78rem;
  overflow-wrap: anywhere;
}

.console__stamp {
  margin-bottom: 4px;
  font: 0.6875rem var(--font-mono);
  color: #9a9aa0;
}

.console__stamp span {
  padding: 1px 6px;
  border-radius: 7px;
  background: #4c7a2a;
  color: #fff;
}

.console__trace {
  margin-top: 10px;
  font: 0.65625rem/1.6 var(--font-mono);
  color: #9a9aa0;
}
</style>
