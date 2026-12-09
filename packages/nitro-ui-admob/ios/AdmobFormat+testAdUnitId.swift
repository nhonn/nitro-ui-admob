extension AdmobFormat {
  /// Google's sample ad unit ID for this format on iOS.
  var testAdUnitId: String {
    switch self {
    case .banner:
      return "ca-app-pub-3940256099942544/2435281174"
    case .interstitial:
      return "ca-app-pub-3940256099942544/4411468910"
    case .rewarded:
      return "ca-app-pub-3940256099942544/1712485313"
    case .rewardedinterstitial:
      return "ca-app-pub-3940256099942544/6978759866"
    case .appopen:
      return "ca-app-pub-3940256099942544/5575463023"
    case .native:
      return "ca-app-pub-3940256099942544/3986624511"
    }
  }
}
