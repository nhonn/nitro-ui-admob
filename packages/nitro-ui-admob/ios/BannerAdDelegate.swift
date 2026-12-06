internal import Foundation
internal import GoogleMobileAds

/// Forwards banner events to closures. The SDK holds its delegate weakly, so the banner view owns this.
final class BannerAdDelegate: NSObject, BannerViewDelegate {
  var onLoaded: (() -> Void)?
  var onFailedToLoad: ((any Error) -> Void)?
  var onImpression: (() -> Void)?
  var onClicked: (() -> Void)?
  var onPaid: ((AdValue) -> Void)?
  var onOpened: (() -> Void)?
  var onClosed: (() -> Void)?

  func bannerViewDidReceiveAd(_ bannerView: BannerView) {
    onLoaded?()
  }

  func bannerView(_ bannerView: BannerView, didFailToReceiveAdWithError error: any Error) {
    onFailedToLoad?(error)
  }

  func bannerViewDidRecordImpression(_ bannerView: BannerView) {
    onImpression?()
  }

  func bannerViewDidRecordClick(_ bannerView: BannerView) {
    onClicked?()
  }

  func bannerView(_ bannerView: BannerView, didRecordPaidEventWith value: AdValue) {
    onPaid?(value)
  }

  func bannerViewWillPresentScreen(_ bannerView: BannerView) {
    onOpened?()
  }

  func bannerViewDidDismissScreen(_ bannerView: BannerView) {
    onClosed?()
  }
}
