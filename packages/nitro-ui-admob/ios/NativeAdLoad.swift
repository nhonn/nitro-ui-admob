internal import Foundation
internal import GoogleMobileAds

/// One native ad request. The SDK holds the loader's delegate weakly and the loader must outlive the request, so
/// this object owns the loader until the request settles; the awaiting caller keeps it alive.
@MainActor
final class NativeAdLoad: NSObject, NativeAdLoaderDelegate {
  private var loader: AdLoader?
  private var continuation: CheckedContinuation<GoogleMobileAds.NativeAd, any Error>?

  func load(adUnitId: String, request: Request) async throws -> GoogleMobileAds.NativeAd {
    return try await withCheckedThrowingContinuation { continuation in
      self.continuation = continuation
      let loader = AdLoader(adUnitID: adUnitId, rootViewController: nil, adTypes: [.native], options: nil)
      loader.delegate = self
      self.loader = loader
      loader.load(request)
    }
  }

  func adLoader(_ adLoader: AdLoader, didReceive nativeAd: GoogleMobileAds.NativeAd) {
    continuation?.resume(returning: nativeAd)
    finish()
  }

  func adLoader(_ adLoader: AdLoader, didFailToReceiveAdWithError error: any Error) {
    continuation?.resume(throwing: error)
    finish()
  }

  private func finish() {
    continuation = nil
    loader = nil
  }
}
