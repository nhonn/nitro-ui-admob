internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

final class HybridRewardedAd: HybridRewardedAdSpec, RewardedAdCallbacks {
  private let ad: GoogleMobileAds.RewardedAd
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

  init(ad: GoogleMobileAds.RewardedAd) throws {
    self.ad = ad
    session = FullScreenAdSession(ad: ad, lifetime: FullScreenAdSession.lifetime)
    try super.init()
    session.owner = self
  }

  static func load(adUnitId: String, options: AdmobRequestOptions?) throws -> any Promise<(any HybridRewardedAdSpec)> {
    return .async { @MainActor in
      let ad = try await loadAd {
        try await GoogleMobileAds.RewardedAd.load(with: adUnitId, request: Request(options: options))
      }
      return try HybridRewardedAd(ad: ad)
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
