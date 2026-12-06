internal import GoogleMobileAds
internal import NitroModules

final class HybridAdmob: HybridAdmobSpec {
  static var isShowingFullScreenAd: Bool {
    return FullScreenAdSession.presentedCount > 0
  }

  static func initialize() throws -> any Promise<Void> {
    return .async { @MainActor in
      try await AdmobInitializer.start().value
    }
  }

  static func setRequestConfiguration(configuration: AdmobRequestConfiguration) throws {
    configuration.apply(to: MobileAds.shared.requestConfiguration)
  }

  static func testAdUnitId(format: AdmobFormat) throws -> String {
    return format.testAdUnitId
  }

  static func addOnAppForegroundListener(listener: any Callback<(), Void>) throws -> AdmobListenerSubscription {
    return AppForegroundObserver.add(listener)
  }
}
