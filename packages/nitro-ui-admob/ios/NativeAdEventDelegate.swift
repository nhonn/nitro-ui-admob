internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

/// Forwards native ad events to the hybrid ad's callbacks. The SDK holds its delegate weakly, so the hybrid ad owns
/// this and this refers back weakly.
final class NativeAdEventDelegate: NSObject, NativeAdDelegate {
  weak var owner: HybridNativeAd?

  func nativeAdDidRecordImpression(_ nativeAd: GoogleMobileAds.NativeAd) {
    owner?.onAdImpression?.callAndForget()
  }

  func nativeAdDidRecordClick(_ nativeAd: GoogleMobileAds.NativeAd) {
    owner?.onAdClicked?.callAndForget()
  }

  func nativeAdWillPresentScreen(_ nativeAd: GoogleMobileAds.NativeAd) {
    owner?.onAdOpened?.callAndForget()
  }

  func nativeAdDidDismissScreen(_ nativeAd: GoogleMobileAds.NativeAd) {
    owner?.onAdClosed?.callAndForget()
  }
}
