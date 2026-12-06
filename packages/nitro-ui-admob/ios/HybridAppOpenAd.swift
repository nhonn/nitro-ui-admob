internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

final class HybridAppOpenAd: HybridAppOpenAdSpec, FullScreenAdCallbacks {
  private let ad: GoogleMobileAds.AppOpenAd
  private let session: FullScreenAdSession

  var onAdShown: (any Callback<(), Void>)?
  var onAdDismissed: (any Callback<(), Void>)?
  var onAdFailedToShow: (any Callback<(AdmobError), Void>)?
  var onAdImpression: (any Callback<(), Void>)?
  var onAdClicked: (any Callback<(), Void>)?
  var onAdPaid: (any Callback<(AdmobAdValue), Void>)?

  var expiresAt: Double {
    return session.expiresAt
  }

  init(ad: GoogleMobileAds.AppOpenAd) throws {
    self.ad = ad
    session = FullScreenAdSession(ad: ad, lifetime: FullScreenAdSession.appOpenLifetime)
    try super.init()
    session.owner = self
  }

  static func load(adUnitId: String, options: AdmobRequestOptions?) throws -> any Promise<(any HybridAppOpenAdSpec)> {
    return .async { @MainActor in
      let ad = try await loadAd {
        try await GoogleMobileAds.AppOpenAd.load(with: adUnitId, request: Request(options: options))
      }
      return try HybridAppOpenAd(ad: ad)
    }
  }

  func show() throws {
    try session.beginPresentation()
    ad.present(from: nil)
  }
}
