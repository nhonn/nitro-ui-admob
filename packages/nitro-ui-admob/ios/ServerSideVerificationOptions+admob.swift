internal import GoogleMobileAds

extension ServerSideVerificationOptions {
  convenience init(_ options: AdmobServerSideVerificationOptions) {
    self.init()
    userIdentifier = options.userId
    customRewardText = options.customData
  }
}
