import { defineConfig } from 'vitepress';
import siteMeta from '../.generated/site-meta.json' with { type: 'json' };

export default defineConfig({
  base: '/Mimir/',
  title: 'Mimir',
  description:
    '100% local, covert dual-channel meeting transcription and speaker diarization for macOS, Windows, and Linux.',
  appearance: 'dark',
  lastUpdated: false,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/Mimir/icon.png' }],
  ],
  themeConfig: {
    logo: '/mimir-icon.svg',
    siteTitle: 'Mimir',
    nav: [
      { text: 'Get Started', link: '/docs/getting-started' },
      {
        text: 'Workflows',
        items: [
          { text: 'Capture & Diarization', link: '/docs/capture-and-diarization' },
          { text: 'Calendar & Call Apps', link: '/docs/calendar-and-call-apps' },
          { text: 'MCP & Assistants', link: '/docs/mcp-and-assistants' },
          { text: 'USBuddy Local AI', link: '/docs/local-inference-usbuddy' },
        ],
      },
      { text: 'Architecture', link: '/docs/architecture' },
      { text: `v${siteMeta.version}`, link: 'https://github.com/skullzarmy/Mimir/releases' },
    ],
    sidebar: [
      {
        text: 'Start Here',
        items: [
          { text: 'Getting Started', link: '/docs/getting-started' },
          { text: 'Capture & Diarization', link: '/docs/capture-and-diarization' },
        ],
      },
      {
        text: 'Integrations',
        items: [
          { text: 'Calendar & Call Apps', link: '/docs/calendar-and-call-apps' },
          { text: 'MCP, HTTP/SSE & CLI', link: '/docs/mcp-and-assistants' },
          { text: 'Fully Local AI (USBuddy)', link: '/docs/local-inference-usbuddy' },
        ],
      },
      {
        text: 'Design & Security',
        items: [
          { text: 'Architecture', link: '/docs/architecture' },
          { text: 'Security Policy', link: '/docs/security' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/skullzarmy/Mimir' },
    ],
    editLink: {
      pattern: ({ filePath }) => {
        if (filePath.startsWith('docs/')) {
          const slug = filePath.replace(/^docs\//, '').replace(/\.md$/, '');
          if (slug === 'architecture' || slug === 'security') {
            return `https://github.com/skullzarmy/Mimir/edit/main/${slug.toUpperCase()}.md`;
          }
          return `https://github.com/skullzarmy/Mimir/edit/main/docs/${slug.toUpperCase()}.md`;
        }
        return `https://github.com/skullzarmy/Mimir/edit/main/site/src/${filePath}`;
      },
      text: 'Edit this page on GitHub',
    },
    footer: {
      message: 'Released into the public domain under The Unlicense.',
      copyright: 'Mimir · Sister project to USBuddy',
    },
  },
});
