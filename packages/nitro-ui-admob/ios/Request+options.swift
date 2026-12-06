internal import GoogleMobileAds

extension Request {
  /// An ad request with the targeting in `options`.
  convenience init(options: AdmobRequestOptions?) {
    self.init()
    keywords = options?.keywords
    contentURL = options?.contentUrl
    neighboringContentURLs = options?.neighboringContentUrls
  }
}
