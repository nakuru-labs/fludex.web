// docs/.vitepress/theme/data/landing.ts
// Text of the landing page sections.

export const STORE_URL = 'https://u3d.as/3TW4'
export const DEMO_URL = '/demo'
export const REQUIRED_UNITY = '2022.3'

export interface Fact {
  title: string
  text: string
}

export const DEVICE_FACTS: Fact[] = [
  { title: 'GPU', text: 'Which chip draws the game' },
  { title: 'API', text: 'Metal, Vulkan or GLES' },
  { title: 'RAM', text: 'How much memory it has' },
  { title: 'Build', text: 'Which version this is' },
  { title: 'Screen', text: 'Resolution and DPI' },
  { title: 'PlayerPrefs', text: 'What is saved' },
]

export const FEATURES: Fact[] = [
  { title: 'Modular', text: 'Use one module or all of them.' },
  { title: 'Yours to extend', text: 'Add your own pages and modules in C#.' },
  { title: 'UI Toolkit and App UI', text: 'The UI is ready. You do not need to set up prefabs.' },
  { title: 'Any screen', text: 'It fits phones, tablets and desktop.' },
  { title: 'Your trigger', text: 'Open it with taps, a sticky button, a key, your own code, or a mix.' },
]

export interface Question {
  question: string
  answer: string
}

// Also published as FAQ structured data, so keep the answers as plain text.
export const QUESTIONS: Question[] = [
  {
    question: 'Does it replace the Unity Profiler?',
    answer: 'No. FludeX shows you which frame was slow and where to look first, on the device. Use the Unity Profiler to look deeper.',
  },
  {
    question: 'Does it work in release builds?',
    answer: 'Yes. Script and engine timings are measured there too. UI drawing time needs a development build.',
  },
  {
    question: 'What does the frame analyzer not see?',
    answer: 'The categories show main thread time. Work on other threads and on the GPU shows only as a wait.',
  },
]

// The demo page: what to try, then what each part of the panel does there.
export const DEMO_STEPS: Fact[] = [
  { title: 'Make a slow frame', text: 'Press Spawn boss. The scene freezes for a moment. The boss also appears by itself every 20 seconds.' },
  { title: 'Open FludeX', text: 'Double-tap the FludeX button under Spawn boss, or press the ` key. It opens on Performance.' },
  { title: 'Find that frame', text: 'Tap a red frame in Performance to see what held it.' },
]

export const DEMO_MODULES: Fact[] = [
  { title: 'Performance', text: 'Frame history, the slowest frames and events such as Boss spawned.' },
  { title: 'Console', text: 'Logs with search and filters. The messages here are test messages.' },
  { title: 'Playground', text: 'Cheat controls written in C#. The Boss tab has its own Spawn boss button.' },
  { title: 'Overview', text: 'Device, screen, system and build information.' },
  { title: 'Widget Showcase', text: 'Not one of the four modules. It is an example that shows the widgets you can build with.' },
]
