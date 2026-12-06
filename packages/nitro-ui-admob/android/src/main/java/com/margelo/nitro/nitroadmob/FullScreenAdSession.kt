package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.appopen.AppOpenAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.common.AdValue
import com.google.android.libraries.ads.mobile.sdk.common.FullScreenContentError
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.rewarded.RewardedAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.rewardedinterstitial.RewardedInterstitialAdEventCallback
import com.margelo.nitro.core.callAndForget
import java.util.concurrent.atomic.AtomicInteger

/** Presentation state and SDK event handling shared by every full-screen ad; it is the ad's event callback. */
internal class FullScreenAdSession(private val owner: FullScreenAdCallbacks, lifetimeMillis: Long) :
  InterstitialAdEventCallback,
  RewardedAdEventCallback,
  RewardedInterstitialAdEventCallback,
  AppOpenAdEventCallback {
  /** When the ad expires, in milliseconds since the Unix epoch. */
  val expiresAt = (System.currentTimeMillis() + lifetimeMillis).toDouble()
  private var shown = false
  private var presenting = false

  fun beginPresentation() {
    check(!shown) { "This ad was already shown. Load a new ad." }
    check(System.currentTimeMillis() < expiresAt) { "This ad expired. Load a new ad." }
    shown = true
    presenting = true
    presentedCount.incrementAndGet()
  }

  fun userEarnedReward() = onMain {
    val rewarded = owner as? RewardedAdCallbacks ?: return@onMain
    rewarded.onUserEarnedReward?.callAndForget(rewarded.reward)
  }

  override fun onAdShowedFullScreenContent() = onMain { owner.onAdShown?.callAndForget() }

  override fun onAdDismissedFullScreenContent() = onMain {
    owner.onAdDismissed?.callAndForget()
    endPresentation()
  }

  override fun onAdFailedToShowFullScreenContent(fullScreenContentError: FullScreenContentError) = onMain {
    owner.onAdFailedToShow?.callAndForget(AdmobError(fullScreenContentError.code.name, fullScreenContentError.message))
    endPresentation()
  }

  override fun onAdImpression() = onMain { owner.onAdImpression?.callAndForget() }

  override fun onAdClicked() = onMain { owner.onAdClicked?.callAndForget() }

  override fun onAdPaid(value: AdValue) = onMain { owner.onAdPaid?.callAndForget(value.toAdmobAdValue()) }

  /** Drops the JavaScript callbacks once the ad is gone, breaking cycles through callbacks that capture the ad. */
  private fun endPresentation() {
    if (!presenting) return
    presenting = false
    presentedCount.decrementAndGet()
    owner.onAdShown = null
    owner.onAdDismissed = null
    owner.onAdFailedToShow = null
    owner.onAdImpression = null
    owner.onAdClicked = null
    owner.onAdPaid = null
    (owner as? RewardedAdCallbacks)?.onUserEarnedReward = null
  }

  companion object {
    /** How long interstitial and rewarded ads stay valid after loading. */
    const val LIFETIME_MILLIS = 60 * 60 * 1000L
    /** How long app open ads stay valid after loading. */
    const val APP_OPEN_LIFETIME_MILLIS = 4 * 60 * 60 * 1000L
    /** The number of ads presented and not yet dismissed or failed. */
    val presentedCount = AtomicInteger()
  }
}
