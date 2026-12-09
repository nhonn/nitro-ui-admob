internal import GoogleMobileAds
internal import NitroModules
internal import NitroUIRenderer
internal import UIKit

/// Hosts NitroUI children in the SDK's native ad view. Holds no hybrid children: the SDK view's asset properties
/// are weak, so a child's `parentReference` back to this view forms no cycle.
final class HybridNativeAdContainerView: HybridNativeAdContainerViewSpec {
  typealias AllowedChildrenType = any View

  let view = GoogleMobileAds.NativeAdView(frame: .zero)
  let layoutNode = LayoutNode()
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []

  func setAssetView(asset: NativeAdAsset, view assetView: (any HybridViewSpec)?) throws {
    let native = assetView?.view
    switch asset {
    case .headline:
      view.headlineView = native
    case .body:
      view.bodyView = native
    case .calltoaction:
      view.callToActionView = native
    case .icon:
      view.iconView = native
    case .advertiser:
      view.advertiserView = native
    case .store:
      view.storeView = native
    case .price:
      view.priceView = native
    case .starrating:
      view.starRatingView = native
    }
  }

  func setMediaView(view mediaView: (any HybridNativeAdMediaViewSpec)?) throws {
    let next: GoogleMobileAds.MediaView?
    if let mediaView {
      guard let media = mediaView as? HybridNativeAdMediaView else {
        throw RuntimeError("Expected a NativeAdMediaView.")
      }
      next = media.view
    } else {
      next = nil
    }
    // The SDK only binds the media view it holds, so the outgoing view would keep showing the old ad's media.
    if let current = view.mediaView, current !== next {
      current.mediaContent = nil
    }
    view.mediaView = next
  }

  func registerAd(nativeAd: any HybridNativeAdSpec) throws {
    guard let nativeAd = nativeAd as? HybridNativeAd else {
      throw RuntimeError("Expected a NativeAd from NativeAd.load.")
    }
    guard !nativeAd.destroyed else {
      throw RuntimeError("This ad was destroyed. Load a new ad.")
    }
    view.mediaView?.mediaContent = nativeAd.ad.mediaContent
    // Assigning the ad last registers the asset views set above.
    view.nativeAd = nativeAd.ad
  }

  func unregisterAd() throws {
    view.nativeAd = nil
    view.mediaView?.mediaContent = nil
    view.mediaView = nil
    view.headlineView = nil
    view.bodyView = nil
    view.callToActionView = nil
    view.iconView = nil
    view.advertiserView = nil
    view.storeView = nil
    view.priceView = nil
    view.starRatingView = nil
  }
}
