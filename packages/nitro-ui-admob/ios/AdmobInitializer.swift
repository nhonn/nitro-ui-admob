internal import Foundation
internal import GoogleMobileAds
internal import NitroModules

/// Starts the Google Mobile Ads SDK once. Main thread only.
enum AdmobInitializer {
  private static var task: Task<Void, Error>?

  /// Returns the in-flight or finished start, or starts the SDK. A failed start is retried by the next call.
  static func start() -> Task<Void, Error> {
    if let task {
      return task
    }
    let task = Task { @MainActor in
      do {
        guard let appId = Bundle.main.object(forInfoDictionaryKey: "GADApplicationIdentifier") as? String,
              !appId.isEmpty else {
          throw RuntimeError("Add GADApplicationIdentifier (your AdMob app ID) to Info.plist.")
        }
        await withCheckedContinuation { (continuation: CheckedContinuation<Void, Never>) in
          MobileAds.shared.start { _ in continuation.resume() }
        }
      } catch {
        AdmobInitializer.task = nil
        throw error
      }
    }
    self.task = task
    return task
  }
}
