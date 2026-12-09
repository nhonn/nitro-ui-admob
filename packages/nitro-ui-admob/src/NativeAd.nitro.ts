import { Android, iOS, type HybridObject } from 'nitro-core'
import type { Image } from 'nitro-ui-renderer/hybrids'
import type { AdmobAdValue } from './AdmobAdValue'
import type { AdmobRequestOptions } from './AdmobRequestOptions'

export * from '#nitro/NativeAd'

/**
 * An ad whose assets the app lays out itself inside a {@link NativeAdView}. Each loaded ad can be shown within one
 * hour of loading; call {@link destroy} once no view shows it.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridNativeAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativeAd' } })
export declare class NativeAd extends HybridObject {
  private constructor()
  /** Loads an ad. Rejects with `"<code>: <message>"` from the SDK. */
  static load(adUnitId: string, options?: AdmobRequestOptions): Promise<NativeAd>
  /** When the ad expires, in milliseconds since the Unix epoch. One hour after loading. */
  readonly expiresAt: number
  /** The primary heading. */
  readonly headline?: string
  /** The body text. */
  readonly body?: string
  /** The label of the button that opens the advertiser's page, for example `"Install"`. */
  readonly callToAction?: string
  /** The advertiser's name. */
  readonly advertiser?: string
  /** The app store the advertised app is in, for example `"Google Play"`. */
  readonly store?: string
  /** The price of the advertised app, for example `"Free"`. */
  readonly price?: string
  /** The app store rating, from 0 to 5. */
  readonly starRating?: number
  /** The advertiser's icon, for the `image` prop of an `Image`. */
  readonly icon?: Image
  /** Width divided by height of the main image or video; 0 when unknown. */
  readonly mediaAspectRatio: number
  /** Whether the media is a video. */
  readonly hasVideoContent: boolean
  /** Called when the SDK recorded an impression. */
  onAdImpression?: () => void
  /** Called when the SDK recorded a click. */
  onAdClicked?: () => void
  /** Called with the estimated revenue of the impression. */
  onAdPaid?: (value: AdmobAdValue) => void
  /** Called when a click opened an overlay over the app. */
  onAdOpened?: () => void
  /** Called when that overlay was dismissed. */
  onAdClosed?: () => void
  /** Releases the ad and drops its callbacks. Call it once no {@link NativeAdView} shows the ad. Idempotent. */
  destroy(): void
}
