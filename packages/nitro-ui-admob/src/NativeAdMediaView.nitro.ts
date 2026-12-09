import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/NativeAdMediaView'

/** The native view behind {@link NativeMediaView}: shows the main image or video of the ad its container is registered with. */
@iOS({ language: 'swift', implementation: { className: 'HybridNativeAdMediaView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativeAdMediaView' } })
export declare class NativeAdMediaView extends View {
  public constructor()
  /**
   * Whether this view shows an ad's image or video. False before its {@link NativeAdView} registers an ad and again
   * once the container switches to another media view or unregisters.
   */
  readonly hasMediaContent: boolean
}
