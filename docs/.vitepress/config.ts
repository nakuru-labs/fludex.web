// docs/.vitepress/config.ts
import { defineConfig } from 'vitepress'
import { loadEnv } from 'vite'
import { QUESTIONS, REQUIRED_UNITY, STORE_URL } from './theme/data/landing'

const env = loadEnv('', process.cwd())
const gaId = env.VITE_GA_ID

export default defineConfig({
  title: 'FludeX',
  titleTemplate: ':title | FludeX — Unity Runtime Debug Panel',
  description: 'FludeX is a debug tool that runs inside your Unity game: frame analyzer, console, device info and cheat menu. It works on the device, without the Editor.',
  base: '/',
  appearance: 'force-dark',
  cleanUrls: true,

  sitemap: {
    hostname: 'https://fludex.dev',
    transformItems: (items) => items.filter((i) => !i.url.startsWith('404')),
  },

  // The questions on the landing page, as structured data for search engines.
  transformHead({ pageData }) {
    if (pageData.relativePath !== 'index.md') return []
    return [['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: QUESTIONS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })]]
  },

  // One canonical URL per page (extensionless), avoids duplicate indexing
  transformPageData(pageData) {
    const path = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push([
      'link',
      { rel: 'canonical', href: `https://fludex.dev/${path}` },
    ])
  },

  head: [
    // Fonts
    [
      'link',
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    ],
    [
      'link',
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    ],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;600;700&family=Sora:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
      },
    ],
    // SEO
    ['meta', { name: 'keywords', content: 'Unity debug panel, Unity runtime debug, in-game console Unity, Unity debug console, Unity UI Toolkit debug, Unity debug overlay, runtime debug tool Unity, Unity developer tools, in-game debug tool, Unity game debugging, Unity mobile debug, debug panel Unity asset, UIToolkit runtime debug' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'author', content: 'FludeX' }],
    // JSON-LD structured data
    ['script', { type: 'application/ld+json' }, JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'FludeX',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, iOS, Android, WebGL',
      description: 'FludeX is a debug tool that runs inside your Unity game: frame analyzer, console, device info and cheat menu. It works on the device, without the Editor.',
      url: 'https://fludex.dev',
      image: 'https://fludex.dev/og.png',
      offers: {
        '@type': 'Offer',
        price: '40.00',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: STORE_URL,
      },
      publisher: { '@type': 'Organization', name: 'Nakuru Labs', url: 'https://nakurulabs.com' },
      softwareRequirements: `Unity ${REQUIRED_UNITY} or later`,
      softwareVersion: '1.10.0',
      releaseNotes: 'https://fludex.dev/core/changelog',
      documentation: 'https://fludex.dev/guide/',
    })],
    // Open Graph
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'FludeX' }],
    ['meta', { property: 'og:title', content: 'FludeX — Unity Debug Panel and Frame Analyzer' }],
    ['meta', { property: 'og:description', content: 'See why a frame was slow, right on the device. Frame analyzer, console, device info and cheat menu inside your Unity game.' }],
    ['meta', { property: 'og:image', content: 'https://fludex.dev/og.png' }],
    ['meta', { property: 'og:url', content: 'https://fludex.dev' }],
    // Twitter / X
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'FludeX — Unity Debug Panel and Frame Analyzer' }],
    ['meta', { name: 'twitter:description', content: 'See why a frame was slow, right on the device. Frame analyzer, console, device info and cheat menu inside your Unity game.' }],
    ['meta', { name: 'twitter:image', content: 'https://fludex.dev/og.png' }],
    // Google Analytics
    ...(gaId
      ? [
          // Skip the loader on local machines so our own dev sessions do not count as visitors.
          // gtag stays defined, so the click events in the theme become harmless no-ops.
          ['script', {}, `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}if(!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])$/.test(location.hostname)){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${gaId}';document.head.appendChild(s);gtag('js',new Date());gtag('config','${gaId}');}`],
        ] as [string, Record<string, string>][]
      : []),
  ],

  themeConfig: {
    siteTitle: false,

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Docs', link: '/guide/' },
      { text: 'Asset Store', link: 'https://u3d.as/3TW4', target: '_blank', rel: 'noopener' },
    ],

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/guide/' },
          { text: 'Installation', link: '/guide/installation' },
          { text: 'Quick Start', link: '/guide/quick-start' },
          { text: 'Troubleshooting', link: '/guide/troubleshooting' },
        ],
      },
      {
        text: 'Core',
        items: [
          { text: 'Overview', link: '/core/' },
          { text: 'Triggers', link: '/core/triggers' },
          { text: 'Sticky Trigger', link: '/core/sticky-trigger' },
          { text: 'Editor Settings Window', link: '/core/editor-settings' },
          { text: 'AI Skills', link: '/core/ai-skills' },
          { text: 'WidgetsBook', link: '/core/widgets-book' },
          { text: 'Conditional Widgets', link: '/core/conditional-widgets' },
          { text: 'Core Settings', link: '/core/core-settings' },
          { text: 'Configuration Layers', link: '/core/configuration-layers' },
          { text: 'Haptics', link: '/core/haptics' },
          { text: 'Custom Modules', link: '/core/custom-modules' },
          { text: 'Persistent Storage', link: '/core/persistent-storage' },
          { text: 'PlayerPrefs Access', link: '/core/playerprefs' },
          { text: 'Module Lifecycle', link: '/core/module-lifecycle' },
          { text: 'Changelog', link: '/core/changelog' },
        ],
      },
      {
        text: 'Overview Module',
        items: [
          { text: 'Documentation', link: '/modules/overview/' },
          { text: 'PlayerPrefs', link: '/modules/overview/features/playerprefs' },
          { text: 'Changelog', link: '/modules/overview/changelog' },
        ],
      },
      {
        text: 'Playground Module',
        items: [
          { text: 'Documentation', link: '/modules/playground/' },
          { text: 'Changelog', link: '/modules/playground/changelog' },
        ],
      },
      {
        text: 'Console Module',
        items: [
          { text: 'Documentation', link: '/modules/console/' },
          { text: 'Tags', link: '/modules/console/features/tags' },
          { text: 'Filtering', link: '/modules/console/features/filtering' },
          { text: 'Alerting', link: '/modules/console/features/alerting' },
          { text: 'Detailed View', link: '/modules/console/features/detailed-view' },
          { text: 'Sharing', link: '/modules/console/features/sharing' },
          { text: 'Haptics', link: '/modules/console/features/haptics' },
          { text: 'Changelog', link: '/modules/console/changelog' },
        ],
      },
      {
        text: 'Performance Module',
        items: [
          { text: 'Documentation', link: '/modules/performance/' },
          { text: 'Find a Slow Frame', link: '/modules/performance/features/find-slow-frame' },
          { text: 'Read the Screen', link: '/modules/performance/features/screen' },
          { text: 'Selected Frame', link: '/modules/performance/features/selected-frame' },
          { text: 'Events', link: '/modules/performance/features/events' },
          { text: 'Memory', link: '/modules/performance/features/memory' },
          { text: 'Settings', link: '/modules/performance/features/settings' },
          { text: 'Changelog', link: '/modules/performance/changelog' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Samples', link: '/samples' },
        ],
      },
    ],

    socialLinks: [],
  },
})
