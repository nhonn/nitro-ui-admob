package com.margelo.nitro.nitroadmob

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.google.android.libraries.ads.mobile.sdk.common.AdRequest
import com.google.android.libraries.ads.mobile.sdk.rewarded.OnUserEarnedRewardListener
import com.google.android.libraries.ads.mobile.sdk.rewarded.ServerSideVerificationOptions
import com.google.android.libraries.ads.mobile.sdk.rewardedinterstitial.RewardedInterstitialAd
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost

@Keep
@DoNotStrip
class HybridRewardedInterstitialAd(private val ad: RewardedInterstitialAd) : HybridRewardedInterstitialAdSpec(), RewardedAdCallbacks {
  override var onAdShown: Callback<() -> Unit>? = null
  override var onAdDismissed: Callback<() -> Unit>? = null
  override var onAdFailedToShow: Callback<(error: AdmobError) -> Unit>? = null
  override var onAdImpression: Callback<() -> Unit>? = null
  override var onAdClicked: Callback<() -> Unit>? = null
  override var onAdPaid: Callback<(value: AdmobAdValue) -> Unit>? = null
  override var onUserEarnedReward: Callback<(reward: AdmobReward) -> Unit>? = null
  override val reward: AdmobReward
    get() = ad.getRewardItem().let { AdmobReward(it.type, it.amount.toDouble()) }
  private val session = FullScreenAdSession(this, FullScreenAdSession.LIFETIME_MILLIS)
  override val expiresAt: Double
    get() = session.expiresAt

  init {
    ad.adEventCallback = session
  }

  override fun setServerSideVerificationOptions(options: AdmobServerSideVerificationOptions) =
    ad.setServerSideVerificationOptions(ServerSideVerificationOptions(options.userId ?: "", options.customData ?: ""))

  override fun show() {
    val activity = AndroidHost.activity
    session.beginPresentation()
    ad.show(activity, OnUserEarnedRewardListener { session.userEarnedReward() })
  }

  companion object : HybridRewardedInterstitialAdSpec.Companion {
    override fun load(adUnitId: String, options: AdmobRequestOptions?): Promise<HybridRewardedInterstitialAdSpec> =
      Promise.async(AdmobInitializer.scope) {
        HybridRewardedInterstitialAd(awaitAd { RewardedInterstitialAd.load(AdRequest.Builder(adUnitId).setOptions(options).build(), it) })
      }
  }
}
