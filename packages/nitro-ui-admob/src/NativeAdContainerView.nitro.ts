import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'
import type { NativeAd } from './NativeAd.nitro'
import type { NativeAdAsset } from './NativeAdAsset'
import type { NativeAdMediaView } from './NativeAdMediaView.nitro'

export * from '#nitro/NativeAdContainerView'

/** The native view behind {@link NativeAdView}. Its descendants display the assets of one {@link NativeAd}. */
@iOS({ language: 'swift', implementation: { className: 'HybridNativeAdContainerView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativeAdContainerView' } })
export declare class NativeAdContainerView extends View {
  public constructor()
  /** Marks `view`, a descendant of this view, as displaying `asset`; `undefined` clears it. Applies on the next {@link registerAd}. */
  setAssetView(asset: NativeAdAsset, view?: View): void
  /** Sets the descendant that shows the ad's media; `undefined` clears it. Applies on the next {@link registerAd}. */
  setMediaView(view?: NativeAdMediaView): void
  /**
   * Hands `nativeAd` and the marked views to the SDK, which then records impressions and clicks. Call again after an
   * asset or media view changed.
   * @throws If `nativeAd` was destroyed.
   */
  registerAd(nativeAd: NativeAd): void
  /** Detaches the ad and forgets every asset and media view. */
  unregisterAd(): void
}
