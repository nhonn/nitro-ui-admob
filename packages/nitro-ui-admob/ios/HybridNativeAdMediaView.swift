internal import GoogleMobileAds
internal import NitroModules
internal import NitroUIRenderer
internal import UIKit

final class HybridNativeAdMediaView: HybridNativeAdMediaViewSpec {
  typealias AllowedChildrenType = Never

  let view = GoogleMobileAds.MediaView(frame: .zero)
  let layoutNode = LayoutNode()
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []

  var hasMediaContent: Bool { view.mediaContent != nil }
}
