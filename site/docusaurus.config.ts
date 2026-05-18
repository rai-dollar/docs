import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'RAI Dollar Docs',
  tagline: 'A decentralized, floating-peg stablecoin protocol',
  favicon: 'img/favicon.ico',

  url: 'https://docs.raidollar.tech',
  baseUrl: '/',

  organizationName: 'rai-dollar',
  projectName: 'docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/rai-dollar/docs/tree/main/site/',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'RAI Dollar',
      logo: {
        alt: 'RAI Dollar Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/rai-dollar',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/introduction/what-is-rai-dollar',
            },
            {
              label: 'Borrowing',
              to: '/docs/borrowing/open-a-trove',
            },
            {
              label: 'Redemption',
              to: '/docs/rd/redemption',
            },
            {
              label: 'Advanced',
              to: '/docs/advanced/architecture',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            // Add Discord / X / Forum links here.
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Contracts on GitHub',
              href: 'https://github.com/rai-dollar',
            },
            {
              label: 'Docs repo',
              href: 'https://github.com/rai-dollar/docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} RAI Dollar.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['solidity'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
