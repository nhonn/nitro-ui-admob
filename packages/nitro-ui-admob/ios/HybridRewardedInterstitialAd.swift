internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

final class HybridRewardedInterstitialAd: HybridRewardedInterstitialAdSpec, RewardedAdCallbacks {
  private let ad: GoogleMobileAds.RewardedInterstitialAd
  private let session: FullScreenAdSession

  var onAdShown: (any Callback<(), Void>)?
  var onAdDismissed: (any Callback<(), Void>)?
  var onAdFailedToShow: (any Callback<(AdmobError), Void>)?
  var onAdImpression: (any Callback<(), Void>)?
  var onAdClicked: (any Callback<(), Void>)?
  var onAdPaid: (any Callback<(AdmobAdValue), Void>)?
  var onUserEarnedReward: (any Callback<(AdmobReward), Void>)?

  var reward: AdmobReward {
    return AdmobReward(type: ad.adReward.type, amount: ad.adReward.amount.doubleValue)
  }

  var expiresAt: Double {
    return session.expiresAt
  }

  init(ad: GoogleMobileAds.RewardedInterstitialAd) throws {
    self.ad = ad
    session = FullScreenAdSession(ad: ad, lifetime: FullScreenAdSession.lifetime)
    try super.init()
    session.owner = self
  }

  static func load(adUnitId: String, options: AdmobRequestOptions?) throws -> any Promise<(any HybridRewardedInterstitialAdSpec)> {
    return .async { @MainActor in
      let ad = try await loadAd {
        try await GoogleMobileAds.RewardedInterstitialAd.load(with: adUnitId, request: Request(options: options))
      }
      return try HybridRewardedInterstitialAd(ad: ad)
    }
  }

  func setServerSideVerificationOptions(options: AdmobServerSideVerificationOptions) throws {
    ad.serverSideVerificationOptions = ServerSideVerificationOptions(options)
  }

  func show() throws {
    try session.beginPresentation()
    ad.present(from: nil, userDidEarnRewardHandler: session.userEarnedReward)
  }
}
