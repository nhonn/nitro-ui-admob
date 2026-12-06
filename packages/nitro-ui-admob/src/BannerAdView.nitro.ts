import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'
import type { AdmobAdValue } from './AdmobAdValue'
import type { AdmobError } from './AdmobError'
import type { AdmobRequestOptions } from './AdmobRequestOptions'
import type { BannerAdDimensions } from './BannerAdDimensions'
import type { BannerAdSize } from './BannerAdSize'

export * from '#nitro/BannerAdView'

/** The native view behind {@link BannerAd}. It loads an ad once `adUnitId` is set and, for adaptive sizes, laid out. */
@iOS({ language: 'swift', implementation: { className: 'HybridBannerAdView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridBannerAdView' } })
export declare class BannerAdView extends View {
  public constructor()
  /** The AdMob ad unit ID. An empty string loads nothing. */
  adUnitId: string
  /** The banner size. Changing it loads a new ad. */
  size: BannerAdSize
  /** Targeting for the ad requests. Changing it loads a new ad. */
  requestOptions?: AdmobRequestOptions
  /** Called when an ad loaded, with its size. */
  onAdLoaded?: (dimensions: BannerAdDimensions) => void
  /** Called when an ad request failed. */
  onAdFailedToLoad?: (error: AdmobError) => void
  /** Called when the SDK recorded an impression. */
  onAdImpression?: () => void
  /** Called when the SDK recorded a click. */
  onAdClicked?: () => void
  /** Called with the estimated revenue of an impression. */
  onAdPaid?: (value: AdmobAdValue) => void
  /** Called when the ad opened an overlay over the app. */
  onAdOpened?: () => void
  /** Called when the overlay opened by the ad was dismissed. */
  onAdClosed?: () => void
  /** Called with the ad size before each request, so the layout can reserve it. */
  onSizeChange?: (dimensions: BannerAdDimensions) => void
  /** Stops ad requests, drops all callbacks and releases the native banner. The view stays mountable. */
  destroy(): void
}
