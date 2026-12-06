internal import GoogleMobileAds

extension BannerAdSize {
  /// The SDK size of a fixed-size banner, or `nil` for `anchoredAdaptive`, which depends on the laid-out width.
  var fixedAdSize: AdSize? {
    switch self {
    case .anchoredadaptive:
      return nil
    case .banner:
      return AdSizeBanner
    case .largebanner:
      return AdSizeLargeBanner
    case .mediumrectangle:
      return AdSizeMediumRectangle
    case .fullbanner:
      return AdSizeFullBanner
    case .leaderboard:
      return AdSizeLeaderboard
    }
  }
}
