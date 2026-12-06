import { Android, iOS, type HybridObject } from 'nitro-core'
import type { AdmobAdValue } from './AdmobAdValue'
import type { AdmobError } from './AdmobError'
import type { AdmobReward } from './AdmobReward'
import type { AdmobRequestOptions } from './AdmobRequestOptions'
import type { AdmobServerSideVerificationOptions } from './AdmobServerSideVerificationOptions'

export * from '#nitro/RewardedInterstitialAd'

/** A full-screen ad shown at transition points that grants a reward when watched, without an opt-in. Each loaded ad can be shown once, within one hour of loading. */
@iOS({ language: 'swift', implementation: { className: 'HybridRewardedInterstitialAd' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridRewardedInterstitialAd' } })
export declare class RewardedInterstitialAd extends HybridObject {
  private constructor()
  /** Loads an ad. Rejects with `"<code>: <message>"` from the SDK. */
  static load(adUnitId: string, options?: AdmobRequestOptions): Promise<RewardedInterstitialAd>
  /** When the ad expires, in milliseconds since the Unix epoch. */
  readonly expiresAt: number
  /** The reward granted when the user finishes the ad. */
  readonly reward: AdmobReward
  /** Called when the user earned `reward`. */
  onUserEarnedReward?: (reward: AdmobReward) => void
  /** Sets the data forwarded to your server-side verification callback. Call it before {@link show}. */
  setServerSideVerificationOptions(options: AdmobServerSideVerificationOptions): void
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
