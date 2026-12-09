// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const repo = 'https://github.com/nhonn/nitro-ui-admob'
const npm = 'https://www.npmjs.com/package/nitro-ui-admob'

export default defineConfig({
  site: 'https://nitro-ui-admob.otterspark.xyz',
  // Same URLs as before: /docs/page, emitted as docs/page.html.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    starlight({
      title: 'nitro-ui-admob',
      description:
        'Google Mobile Ads (AdMob) for NitroUI apps: banner, interstitial, rewarded, rewarded interstitial and app open ads.',
      logo: { src: './src/assets/logo.svg', alt: 'nitro-ui-admob' },
      favicon: '/img/logo.svg',
      social: [
        { icon: 'npm', label: 'npm', href: npm },
        { icon: 'github', label: 'GitHub', href: repo },
      ],
      editLink: { baseUrl: `${repo}/edit/master/website/` },
      customCss: ['@fontsource-variable/dm-sans', './src/styles/custom.css'],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      components: { Banner: './src/components/Banner.astro' },
      // Fails the build on broken internal links and anchors.
      plugins: [starlightLinksValidator()],
      sidebar: [
        { label: 'Overview', slug: 'docs' },
        {
          label: 'Get started',
          items: [
            'docs/getting-started/installation',
            'docs/getting-started/native-setup',
            'docs/getting-started/quick-start',
          ],
        },
        {
          label: 'Guides',
          items: [
            'docs/guides/full-screen-ads',
            'docs/guides/rewarded-ads',
            'docs/guides/preloading',
            'docs/guides/app-open-ads',
            'docs/guides/banner-ads',
            'docs/guides/request-configuration',
            'docs/guides/revenue',
            'docs/guides/errors',
            'docs/guides/platform-differences',
          ],
        },
        {
          label: 'API reference',
          items: [
            'docs/api/admob',
            'docs/api/interstitial-ad',
            'docs/api/rewarded-ad',
            'docs/api/rewarded-interstitial-ad',
            'docs/api/app-open-ad',
            'docs/api/banner-ad',
            'docs/api/ad-preloader',
            'docs/api/start-app-open-ads',
            'docs/api/types',
            'docs/api/errors',
          ],
        },
        {
          label: 'Resources',
          items: [
            'docs/resources/example-app',
            'docs/resources/contributing',
            'docs/resources/changelog',
          ],
        },
      ],
    }),
  ],
})
