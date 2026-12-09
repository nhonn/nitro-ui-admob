internal import Foundation
internal import GoogleMobileAds
internal import NitroModules
internal import NitroUIRenderer

final class HybridNativeAd: HybridNativeAdSpec {
  let ad: GoogleMobileAds.NativeAd
  private let delegate = NativeAdEventDelegate()
  private(set) var destroyed = false

  let expiresAt: Double
  let icon: (any HybridImageSpec)?

  var onAdImpression: (any Callback<(), Void>)?
  var onAdClicked: (any Callback<(), Void>)?
  var onAdPaid: (any Callback<(AdmobAdValue), Void>)?
  var onAdOpened: (any Callback<(), Void>)?
  var onAdClosed: (any Callback<(), Void>)?

  var headline: String? { ad.headline }
  var body: String? { ad.body }
  var callToAction: String? { ad.callToAction }
  var advertiser: String? { ad.advertiser }
  var store: String? { ad.store }
  var price: String? { ad.price }
  var starRating: Double? { ad.starRating?.doubleValue }
  var mediaAspectRatio: Double { Double(ad.mediaContent.aspectRatio) }
  var hasVideoContent: Bool { ad.mediaContent.hasVideoContent }

  init(ad: GoogleMobileAds.NativeAd) throws {
    self.ad = ad
    expiresAt = (Date().timeIntervalSince1970 + FullScreenAdSession.lifetime) * 1000
    icon = try ad.icon?.image.map { try HybridImage(uiImage: $0) }
    try super.init()
    delegate.owner = self
    ad.delegate = delegate
    ad.paidEventHandler = { [weak self] value in
      self?.onAdPaid?.callAndForget(value.admobAdValue)
    }
  }

  static func load(adUnitId: String, options: AdmobRequestOptions?) throws -> any Promise<(any HybridNativeAdSpec)> {
    return .async { @MainActor in
      let ad = try await loadAd {
        let load = NativeAdLoad()
        return try await load.load(adUnitId: adUnitId, request: Request(options: options))
      }
      return try HybridNativeAd(ad: ad)
    }
  }

  func destroy() throws {
    guard !destroyed else { return }
    destroyed = true
    ad.delegate = nil
    ad.paidEventHandler = nil
    onAdImpression = nil
    onAdClicked = nil
    onAdPaid = nil
    onAdOpened = nil
    onAdClosed = nil
  }
}
