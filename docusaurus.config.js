// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
title: 'FUTBOL',
tagline: 'All About Barça',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
url: 'https://www.futbol.kr',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
organizationName: 'Rocky-kr',
projectName: 'futbol',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  plugins: [
    function sharedThemePreference({siteStorage}) {
      return {
        name: 'shared-theme-preference',
        injectHtmlTags() {
          return {
            headTags: [{tagName: 'script', innerHTML: String.raw`(() => {
  const key = 'futbol_theme'
  const storageKey = ${JSON.stringify('theme' + siteStorage.namespace)}
  const root = document.documentElement
  const valid = value => ['light', 'dark', 'system'].includes(value)
  const read = () => (document.cookie.match(/(?:^|;\s*)futbol_theme=(light|dark|system)(?:;|$)/) || [])[1]
  const write = choice => {
    document.cookie = key + '=' + choice + '; Domain=futbol.kr; Path=/; Max-Age=31536000; Secure; SameSite=Lax'
  }
  const shared = read()
  if (shared) {
    try {
      if (shared === 'system') localStorage.removeItem(storageKey)
      else localStorage.setItem(storageKey, shared)
    } catch {}
  }
  new MutationObserver(() => {
    const choice = root.dataset.themeChoice
    if (valid(choice) && read() !== choice) write(choice)
  }).observe(root, {attributes: true, attributeFilter: ['data-theme-choice']})
})()`}],
          };
        },
      };
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'FUTBOL',
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '아카이브',
          },
          {to: '/blog', label: '뉴스', position: 'left'},
          {href: 'https://bbs.futbol.kr/board', html: '게시판', position: 'left', target: '_self'},

        ],
      },

footer: {
  style: 'dark',
  copyright: `Copyright © ${new Date().getFullYear()} FUTBOL. All rights reserved.`,
},
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
