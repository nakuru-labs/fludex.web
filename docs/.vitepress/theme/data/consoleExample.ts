// docs/.vitepress/theme/data/consoleExample.ts
// Example log lines for the Console illustration.

export type LogLevel = 'info' | 'warn' | 'error'

export interface LogLine {
  level: LogLevel
  tag: string
  tagColor?: 'violet' | 'blue'
  text: string
  source: string
  time: string
  repeats?: number
}

export const LOG_LINES: LogLine[] = [
  { level: 'error', tag: 'COMBAT', tagColor: 'violet', text: 'NullReferenceException in CombatResolver.ApplyDamage', source: 'CombatResolver.ApplyDamage()', time: '38:31.204' },
  { level: 'info', tag: 'AI', text: 'Goblin Scout lost sight — returning to patrol', source: 'ScoutBrain.Patrol()', time: '38:32.011' },
  { level: 'info', tag: 'RENDER', text: 'Shadow map rendered — 1 cascade, 2048px', source: 'ShadowPass.Render()', time: '38:33.480', repeats: 4 },
  { level: 'warn', tag: 'AUDIO', text: 'SFX pool exhausted — oldest source reused', source: 'SfxPool.Rent()', time: '38:35.902' },
  { level: 'error', tag: 'NET', text: 'Deserialization failure on packet 0x95 — dropping and requesting resend', source: 'PacketReader.Read()', time: '38:37.570' },
  { level: 'info', tag: 'SESSION', tagColor: 'blue', text: 'Presence ping sent — player online', source: 'Session.Ping()', time: '38:38.119', repeats: 4 },
  { level: 'warn', tag: 'NET', text: 'Prediction mismatch for Vex — reconciling 5 frames', source: 'Prediction.Reconcile()', time: '38:39.664', repeats: 2 },
  { level: 'info', tag: 'WORLD', text: 'Zone transition started — Ashwood Forest', source: 'ZoneLoader.Enter()', time: '38:40.250' },
]

export const LEVELS: { level: LogLevel; title: string; count: string }[] = [
  { level: 'info', title: 'Info', count: '999+' },
  { level: 'warn', title: 'Warnings', count: '148' },
  { level: 'error', title: 'Errors', count: '91' },
]
