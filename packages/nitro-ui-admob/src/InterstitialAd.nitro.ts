import { Android, iOS, type HybridObject } from 'nitro-core'
import type { AdmobAdValue } from './AdmobAdValue'
import type { AdmobError } from './AdmobError'
import type { AdmobRequestOptions } from './AdmobRequestOptions'

export * from '#nitro/InterstitialAd'

/** A full-screen ad shown at natural transition points. Each loaded ad can be shown once, within one hour of loading. */
@iOS({ language: 'swift', implementation: { className: 'HybridInterstitialAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridInterstitialAd' } })
export declare class InterstitialAd extends HybridObject {
  private constructor()
  /** Loads an ad. Rejects with `"<code>: <message>"` from the SDK. */
  static load(adUnitId: string, options?: AdmobRequestOptions): Promise<InterstitialAd>
  /** When the ad expires, in milliseconds since the Unix epoch. */
  readonly expiresAt: number
  /** Called when the ad starts covering the screen. */
  onAdShown?: () => void
  /** Called when the user dismissed the ad. */
  onAdDismissed?: () => void
  /** Called when the ad could not be presented. */
  onAdFailedToShow?: (error: AdmobError) => void
  /** Called when the SDK recorded an impression. */
  onAdImpression?: () => void
  /** Called when the SDK recorded a click. */
  onAdClicked?: () => void
  /** Called with the estimated revenue of the impression. */
  onAdPaid?: (value: AdmobAdValue) => void
  /**
   * Presents the ad over the current screen. Callbacks are cleared once it is dismissed or fails to show.
   * @throws If this ad was already shown or has expired.
   */
  show(): void
}
