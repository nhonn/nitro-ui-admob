internal import NitroModules

/// The JavaScript callbacks every full-screen ad spec declares.
protocol FullScreenAdCallbacks: AnyObject {
  var onAdShown: (any Callback<(), Void>)? { get set }
  var onAdDismissed: (any Callback<(), Void>)? { get set }
  var onAdFailedToShow: (any Callback<(AdmobError), Void>)? { get set }
  var onAdImpression: (any Callback<(), Void>)? { get set }
  var onAdClicked: (any Callback<(), Void>)? { get set }
  var onAdPaid: (any Callback<(AdmobAdValue), Void>)? { get set }
}
