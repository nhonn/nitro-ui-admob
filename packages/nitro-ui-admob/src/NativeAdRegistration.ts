import type { NativeAdAsset } from './NativeAdAsset'

/** The calls {@link NativeAdRegistration} makes on the native container, see `NativeAdContainerView`. */
export interface NativeAdContainer<Ad, AssetView, MediaView> {
  setAssetView(asset: NativeAdAsset, view?: AssetView): void
  setMediaView(view?: MediaView): void
  registerAd(nativeAd: Ad): void
  unregisterAd(): void
}

/** Collects the asset views rendered inside one NativeAdView and keeps its native container registered with the ad. */
export class NativeAdRegistration<Ad, AssetView, MediaView> {
  private container: NativeAdContainer<Ad, AssetView, MediaView> | undefined
  private nativeAd: Ad | undefined
  private mediaView: MediaView | undefined
  private readonly assetViews = new Map<NativeAdAsset, AssetView>()

  /** Pushes the collected views to `container` and registers it once an ad is set. */
  attach(container: NativeAdContainer<Ad, AssetView, MediaView>): void {
    this.container = container
    for (const [asset, view] of this.assetViews) container.setAssetView(asset, view)
    container.setMediaView(this.mediaView)
    this.register()
  }

  /** Unregisters the container. Later view changes are only collected. */
  detach(): void {
    const container = this.container
    if (container === undefined) return
    this.container = undefined
    container.unregisterAd()
  }

  setNativeAd(nativeAd: Ad): void {
    if (this.nativeAd === nativeAd) return
    this.nativeAd = nativeAd
    this.register()
  }

  setAssetView(asset: NativeAdAsset, view: AssetView): void {
    this.assetViews.set(asset, view)
    this.container?.setAssetView(asset, view)
    this.register()
  }

  /** Clears `asset` if `view` still displays it. */
  removeAssetView(asset: NativeAdAsset, view: AssetView): void {
    if (this.assetViews.get(asset) !== view) return
    this.assetViews.delete(asset)
    this.container?.setAssetView(asset, undefined)
    this.register()
  }

  setMediaView(view: MediaView): void {
    this.mediaView = view
    this.container?.setMediaView(view)
    this.register()
  }

  /** Clears the media view if it is still `view`. */
  removeMediaView(view: MediaView): void {
    if (this.mediaView !== view) return
    this.mediaView = undefined
    this.container?.setMediaView(undefined)
    this.register()
  }

  private register(): void {
    if (this.container === undefined || this.nativeAd === undefined) return
    this.container.registerAd(this.nativeAd)
  }
}
