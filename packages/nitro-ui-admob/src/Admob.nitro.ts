import { Android, iOS, type HybridObject } from 'nitro-core'
import type { AdmobFormat } from './AdmobFormat'
import type { AdmobListenerSubscription } from './AdmobListenerSubscription'
import type { AdmobRequestConfiguration } from './AdmobRequestConfiguration'

export * from '#nitro/Admob'

/**
 * The Google Mobile Ads SDK. The AdMob app ID is read from `GADApplicationIdentifier` in Info.plist on iOS and from
 * the `com.google.android.gms.ads.APPLICATION_ID` meta-data in AndroidManifest.xml on Android.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridAdmob' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridAdmob' } })
export declare class Admob extends HybridObject {
  /** Whether a full-screen ad from this package is on screen. */
  static readonly isShowingFullScreenAd: boolean

  /**
   * Starts the Google Mobile Ads SDK. Idempotent: later calls return the first result.
   * Loading an ad starts the SDK too, so calling this is only needed to start early.
   * @throws If the AdMob app ID is missing from the native app config.
   */
  static initialize(): Promise<void>

  /**
   * Replaces the settings applied to every later ad request. Call it before loading ads, for example once consent
   * is known. Works before and after {@link initialize}.
   */
  static setRequestConfiguration(configuration: AdmobRequestConfiguration): void

  /** Google's sample ad unit ID for `format` on the current platform. Always serves test ads. */
  static testAdUnitId(format: AdmobFormat): string

  /** Calls `listener` each time the app returns from the background. */
  static addOnAppForegroundListener(listener: () => void): AdmobListenerSubscription
}
