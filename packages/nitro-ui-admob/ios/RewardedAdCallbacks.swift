internal import NitroModules

/// The reward members the rewarded ad specs add to `FullScreenAdCallbacks`.
protocol RewardedAdCallbacks: FullScreenAdCallbacks {
  var reward: AdmobReward { get }
  var onUserEarnedReward: (any Callback<(AdmobReward), Void>)? { get set }
}
