/**
 * The size of a banner ad.
 * - `anchoredAdaptive`: the full laid-out width, with a height chosen by the SDK.
 * - `banner`: 320×50. `largeBanner`: 320×100. `mediumRectangle`: 300×250.
 * - `fullBanner`: 468×60. `leaderboard`: 728×90.
 */
export type BannerAdSize =
  'anchoredAdaptive' | 'banner' | 'largeBanner' | 'mediumRectangle' | 'fullBanner' | 'leaderboard'
