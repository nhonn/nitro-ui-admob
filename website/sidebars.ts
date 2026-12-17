import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

// Non-collapsible level-1 categories render as small uppercase section labels (src/css/custom.css).
// Every id must match a file under docs/; the build fails on a missing one.
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Get started',
      collapsible: false,
      items: [
        'getting-started/installation',
        'getting-started/native-setup',
        'getting-started/quick-start',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      items: [
        'guides/full-screen-ads',
        'guides/rewarded-ads',
        'guides/preloading',
        'guides/app-open-ads',
        'guides/banner-ads',
        'guides/native-ads',
        'guides/request-configuration',
        'guides/revenue',
        'guides/errors',
        'guides/platform-differences',
      ],
    },
    {
      type: 'category',
      label: 'API reference',
      collapsible: false,
      items: [
        'api/admob',
        'api/interstitial-ad',
        'api/rewarded-ad',
        'api/rewarded-interstitial-ad',
        'api/app-open-ad',
        'api/banner-ad',
        'api/native-ad',
        'api/native-ad-view',
        'api/ad-preloader',
        'api/start-app-open-ads',
        'api/types',
        'api/errors',
      ],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: ['resources/example-app', 'resources/contributing', 'resources/changelog'],
    },
  ],
}

export default sidebars
