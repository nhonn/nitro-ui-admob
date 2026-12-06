internal import CoreGraphics
internal import Foundation
internal import GoogleMobileAds
internal import NitroModules
internal import NitroUIRenderer
internal import UIKit

final class HybridBannerAdView: HybridBannerAdViewSpec {
  typealias AllowedChildrenType = Never

  let view = UIView(frame: .zero)
  let layoutNode = LayoutNode()
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []

  var adUnitId = ""
  var size: BannerAdSize = .anchoredadaptive
  var requestOptions: AdmobRequestOptions? {
    didSet {
      if requestOptions != oldValue { requestOptionsVersion += 1 }
    }
  }
  var onAdLoaded: (any Callback<(BannerAdDimensions), Void>)?
  var onAdFailedToLoad: (any Callback<(AdmobError), Void>)?
  var onAdImpression: (any Callback<(), Void>)?
  var onAdClicked: (any Callback<(), Void>)?
  var onAdPaid: (any Callback<(AdmobAdValue), Void>)?
  var onAdOpened: (any Callback<(), Void>)?
  var onAdClosed: (any Callback<(), Void>)?
  var onSizeChange: (any Callback<(BannerAdDimensions), Void>)?

  private let delegate = BannerAdDelegate()
  private var banner: BannerView?
  private var containerWidth: CGFloat = 0
  private var requestKey: String?
  private var requestOptionsVersion = 0
  private var destroyed = false

  override init() throws {
    try super.init()
    delegate.onLoaded = { [weak self] in
      guard let self, let banner = self.banner else { return }
      self.onAdLoaded?.callAndForget(Self.dimensions(of: banner.adSize))
    }
    delegate.onFailedToLoad = { [weak self] error in self?.onAdFailedToLoad?.callAndForget(error.admobError) }
    delegate.onImpression = { [weak self] in self?.onAdImpression?.callAndForget() }
    delegate.onClicked = { [weak self] in self?.onAdClicked?.callAndForget() }
    delegate.onPaid = { [weak self] value in self?.onAdPaid?.callAndForget(value.admobAdValue) }
    delegate.onOpened = { [weak self] in self?.onAdOpened?.callAndForget() }
    delegate.onClosed = { [weak self] in self?.onAdClosed?.callAndForget() }
  }

  func setFrame(frame: Frame) throws {
    view.bounds.size = CGSize(width: frame.width, height: frame.height)
    view.center = CGPoint(x: frame.x + frame.width / 2, y: frame.y + frame.height / 2)
    containerWidth = frame.width
    layoutBanner()
    reloadIfNeeded()
  }

  func afterUpdate() throws {
    reloadIfNeeded()
  }

  func destroy() throws {
    guard !destroyed else { return }
    destroyed = true
    onAdLoaded = nil
    onAdFailedToLoad = nil
    onAdImpression = nil
    onAdClicked = nil
    onAdPaid = nil
    onAdOpened = nil
    onAdClosed = nil
    onSizeChange = nil
    releaseBanner()
  }

  /// Requests a new ad when the ad unit, size or, for adaptive banners, the laid-out width changed.
  private func reloadIfNeeded() {
    guard !destroyed, !adUnitId.isEmpty else { return }
    let width = floor(containerWidth)
    let key: String
    if size == .anchoredadaptive {
      guard width > 0 else { return }
      key = "\(adUnitId)|\(size)|\(requestOptionsVersion)|\(width)"
    } else {
      key = "\(adUnitId)|\(size)|\(requestOptionsVersion)"
    }
    guard key != requestKey else { return }
    requestKey = key
    let adUnitId = self.adUnitId
    let size = self.size
    let requestOptions = self.requestOptions
    Task { @MainActor [weak self] in
      do {
        try await AdmobInitializer.start().value
      } catch {
        guard let self, !self.destroyed, self.requestKey == key else { return }
        self.onAdFailedToLoad?.callAndForget(
          AdmobError(code: "initialization-failed", message: error.localizedDescription))
        return
      }
      guard let self, !self.destroyed, self.requestKey == key else { return }
      self.load(
        adUnitId: adUnitId,
        adSize: size.fixedAdSize ?? largeAnchoredAdaptiveBanner(width: width),
        request: Request(options: requestOptions)
      )
    }
  }

  private func load(adUnitId: String, adSize: AdSize, request: Request) {
    releaseBanner()
    let banner = BannerView(adSize: adSize)
    banner.delegate = delegate
    banner.adUnitID = adUnitId
    view.addSubview(banner)
    self.banner = banner
    layoutBanner()
    onSizeChange?.callAndForget(Self.dimensions(of: adSize))
    banner.load(request)
  }

  private func layoutBanner() {
    guard let banner else { return }
    banner.center = CGPoint(x: view.bounds.width / 2, y: view.bounds.height / 2)
    if banner.rootViewController == nil {
      banner.rootViewController = view.window?.rootViewController
    }
  }

  private func releaseBanner() {
    guard let banner else { return }
    banner.delegate = nil
    banner.removeFromSuperview()
    self.banner = nil
  }

  private static func dimensions(of adSize: AdSize) -> BannerAdDimensions {
    return BannerAdDimensions(width: Double(adSize.size.width), height: Double(adSize.size.height))
  }
}
