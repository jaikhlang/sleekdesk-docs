import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'SleekDesk Docs',
  description: 'Official documentation for SleekDesk Web & Desktop — public studio, client portal, proposals, contracts, invoicing, and offline-first sync.',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#18181b' }],
  ],
  themeConfig: {
    siteTitle: 'SleekDesk Docs',
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Overview', link: '/who-is-it-for' },
      { text: 'Features', link: '/features-and-modules' },
      { text: 'Plans', link: '/plans-and-pricing' },
      { text: 'Desktop & Sync', link: '/desktop/using-desktop-app' },
      { text: 'sleekdesk.app', link: 'https://sleekdesk.app' },
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Who SleekDesk Is For', link: '/who-is-it-for' },
          { text: 'Features & Data Models', link: '/features-and-modules' },
          { text: 'Subscription Plans & AI', link: '/plans-and-pricing' },
        ],
      },
      {
        text: 'User Guides',
        items: [
          { text: 'Create & Publish Your Studio', link: '/guides/create-your-studio' },
          { text: 'Clients, Projects & Portal', link: '/guides/clients-projects-portal' },
          { text: 'Proposals, Contracts & Billing', link: '/guides/proposals-contracts-billing' },
          { text: 'Workspaces, AI & API', link: '/guides/workspaces-ai-developers' },
        ],
      },
      {
        text: 'Desktop App & Sync',
        items: [
          { text: 'Using the Desktop App', link: '/desktop/using-desktop-app' },
          { text: 'Cloud Sync & Backups', link: '/desktop/cloud-sync' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/jaikhlang/sleekdesk-docs' },
    ],
    footer: {
      message: 'Documentation for SleekDesk Web & Desktop.',
      copyright: '© SleekDesk',
    },
  },
});
