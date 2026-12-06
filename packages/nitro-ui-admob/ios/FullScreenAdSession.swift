internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

/// Presentation state and SDK event handling shared by every full-screen ad. The SDK holds its delegate weakly, so
/// the hybrid ad owns its session.
final class FullScreenAdSession: NSObject, FullScreenContentDelegate {
  /// How long interstitial and rewarded ads stay valid after loading.
  static let lifetime: TimeInterval = 60 * 60
  /// How long app open ads stay valid after loading.
  static let appOpenLifetime: TimeInterval = 4 * 60 * 60
  /// The number of ads presented and not yet dismissed or failed.
  private(set) static var presentedCount = 0

  /// When the ad expires, in milliseconds since the Unix epoch.
  let expiresAt: Double
  weak var owner: (any FullScreenAdCallbacks)?
  /// Keeps the owner, and with it the JavaScript callbacks, alive while the ad is on screen.
  private var presentedOwner: (any FullScreenAdCallbacks)?
  private var shown = false

  init(ad: any FullScreenPresentingAd, lifetime: TimeInterval) {
    expiresAt = (Date().timeIntervalSince1970 + lifetime) * 1000
    super.init()
    ad.fullScreenContentDelegate = self
  }

  func beginPresentation() throws {
    guard !shown else {
      throw RuntimeError("This ad was already shown. Load a new ad.")
    }
    guard Date().timeIntervalSince1970 * 1000 < expiresAt else {
      throw RuntimeError("This ad expired. Load a new ad.")
    }
    shown = true
    presentedOwner = owner
    Self.presentedCount += 1
  }

  func userEarnedReward() {
    guard let owner = owner as? any RewardedAdCallbacks else { return }
    owner.onUserEarnedReward?.callAndForget(owner.reward)
  }

  func adWillPresentFullScreenContent(_ ad: any FullScreenPresentingAd) {
    owner?.onAdShown?.callAndForget()
  }

  func adDidDismissFullScreenContent(_ ad: any FullScreenPresentingAd) {
    owner?.onAdDismissed?.callAndForget()
    endPresentation()
  }

  func ad(_ ad: any FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: any Error) {
    owner?.onAdFailedToShow?.callAndForget(error.admobError)
    endPresentation()
  }

  func adDidRecordImpression(_ ad: any FullScreenPresentingAd) {
    owner?.onAdImpression?.callAndForget()
  }

  func adDidRecordClick(_ ad: any FullScreenPresentingAd) {
    owner?.onAdClicked?.callAndForget()
  }

  func ad(_ ad: any FullScreenPresentingAd, didRecordPaidEventWith value: AdValue) {
    owner?.onAdPaid?.callAndForget(value.admobAdValue)
  }

  /// Drops the JavaScript callbacks once the ad is gone, breaking cycles through callbacks that capture the ad.
  private func endPresentation() {
    guard let owner = presentedOwner else { return }
    presentedOwner = nil
    Self.presentedCount -= 1
    owner.onAdShown = nil
    owner.onAdDismissed = nil
    owner.onAdFailedToShow = nil
    owner.onAdImpression = nil
    owner.onAdClicked = nil
    owner.onAdPaid = nil
    (owner as? any RewardedAdCallbacks)?.onUserEarnedReward = nil
  }
}
