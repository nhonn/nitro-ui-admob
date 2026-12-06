internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

final class HybridInterstitialAd: HybridInterstitialAdSpec, FullScreenAdCallbacks {
  private let ad: GoogleMobileAds.InterstitialAd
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

  init(ad: GoogleMobileAds.InterstitialAd) throws {
    self.ad = ad
    session = FullScreenAdSession(ad: ad, lifetime: FullScreenAdSession.lifetime)
    try super.init()
    session.owner = self
  }

  static func load(adUnitId: String, options: AdmobRequestOptions?) throws -> any Promise<(any HybridInterstitialAdSpec)> {
    return .async { @MainActor in
      let ad = try await loadAd {
        try await GoogleMobileAds.InterstitialAd.load(with: adUnitId, request: Request(options: options))
      }
      return try HybridInterstitialAd(ad: ad)
    }
  }

  func show() throws {
    try session.beginPresentation()
    ad.present(from: nil)
  }
}
