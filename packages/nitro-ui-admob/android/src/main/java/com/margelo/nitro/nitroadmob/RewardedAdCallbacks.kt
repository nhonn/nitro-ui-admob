package com.margelo.nitro.nitroadmob

import com.margelo.nitro.core.Callback

/** The reward members the rewarded ad specs add to [FullScreenAdCallbacks]. */
interface RewardedAdCallbacks : FullScreenAdCallbacks {
  val reward: AdmobReward
  var onUserEarnedReward: Callback<(reward: AdmobReward) -> Unit>?
}
