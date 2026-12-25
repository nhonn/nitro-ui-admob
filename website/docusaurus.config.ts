import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes as prismThemes } from 'prism-react-renderer'

const repo = 'https://github.com/nhonn/nitro-ui-admob'
const npm = 'https://www.npmjs.com/package/nitro-ui-admob'

const config: Config = {
  title: 'nitro-ui-admob',
  tagline:
    'Google Mobile Ads (AdMob) for NitroUI apps: banner, native, interstitial, rewarded, rewarded interstitial and app open ads.',
  favicon: 'img/logo.svg',

  url: 'https://nitro-ui-admob.otterspark.xyz',
  baseUrl: '/',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  future: {
    v4: true,
    // Everything `faster: true` enables, minus swcHtmlMinimizer: @swc/html's
    // native binding fails to load in Cloudflare Pages builds.
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
  },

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
          editUrl: `${repo}/tree/master/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'keywords',
        content:
          'admob, google mobile ads, nitroui, nitro-ui, nitro modules, ios, android, banner ads, native ads, interstitial ads, rewarded ads, app open ads, ad monetization',
      },
    ],
    // The MiniMax design has no dark palette; enable the switch only after adding dark tokens.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    announcementBar: {
      id: 'release-0-3-0',
      content:
        'nitro-ui-admob 0.3.0 is out with ad unit IDs from .env. <a href="/docs/resources/changelog">Read the changelog</a>',
      isCloseable: true,
    },
    navbar: {
      title: 'nitro-ui-admob',
      logo: { alt: 'nitro-ui-admob', src: 'img/logo.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/docs/guides/full-screen-ads', position: 'left', label: 'Guides' },
        { to: '/docs/api/admob', position: 'left', label: 'API' },
        { to: '/docs/resources/changelog', position: 'left', label: 'Changelog' },
        { href: npm, position: 'right', label: 'npm' },
        { href: repo, position: 'right', label: 'GitHub', className: 'navbar-cta' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', to: '/docs' },
            { label: 'Installation', to: '/docs/getting-started/installation' },
            { label: 'Native setup', to: '/docs/getting-started/native-setup' },
            { label: 'Quick start', to: '/docs/getting-started/quick-start' },
          ],
        },
        {
          title: 'Guides',
          items: [
            { label: 'Full-screen ads', to: '/docs/guides/full-screen-ads' },
            { label: 'Banner ads', to: '/docs/guides/banner-ads' },
            { label: 'Native ads', to: '/docs/guides/native-ads' },
            { label: 'App open ads', to: '/docs/guides/app-open-ads' },
            { label: 'Errors', to: '/docs/guides/errors' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'Admob', to: '/docs/api/admob' },
            { label: 'BannerAd', to: '/docs/api/banner-ad' },
            { label: 'NativeAd', to: '/docs/api/native-ad' },
            { label: 'Types', to: '/docs/api/types' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: repo },
            { label: 'npm', href: npm },
            { label: 'Report an issue', href: `${repo}/issues/new/choose` },
          ],
        },
      ],
      copyright: `MIT License · Copyright © ${new Date().getFullYear()} Noah Nguyen · Part of <a href="https://oss.otterspark.xyz/">OtterSpark OSS</a>`,
    },
    prism: {
      theme: prismThemes.github,
      additionalLanguages: ['bash', 'diff', 'groovy'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
