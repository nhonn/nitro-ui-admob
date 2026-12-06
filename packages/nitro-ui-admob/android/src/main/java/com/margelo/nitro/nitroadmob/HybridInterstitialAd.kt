package com.margelo.nitro.nitroadmob

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.google.android.libraries.ads.mobile.sdk.common.AdRequest
import com.google.android.libraries.ads.mobile.sdk.interstitial.InterstitialAd
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost

@Keep
@DoNotStrip
class HybridInterstitialAd(private val ad: InterstitialAd) : HybridInterstitialAdSpec(), FullScreenAdCallbacks {
  override var onAdShown: Callback<() -> Unit>? = null
  override var onAdDismissed: Callback<() -> Unit>? = null
  override var onAdFailedToShow: Callback<(error: AdmobError) -> Unit>? = null
  override var onAdImpression: Callback<() -> Unit>? = null
  override var onAdClicked: Callback<() -> Unit>? = null
  override var onAdPaid: Callback<(value: AdmobAdValue) -> Unit>? = null
  private val session = FullScreenAdSession(this, FullScreenAdSession.LIFETIME_MILLIS)
  override val expiresAt: Double
    get() = session.expiresAt

  init {
    ad.adEventCallback = session
  }

  override fun show() {
    val activity = AndroidHost.activity
    session.beginPresentation()
    ad.show(activity)
  }

  companion object : HybridInterstitialAdSpec.Companion {
    override fun load(adUnitId: String, options: AdmobRequestOptions?): Promise<HybridInterstitialAdSpec> =
      Promise.async(AdmobInitializer.scope) {
        HybridInterstitialAd(awaitAd { InterstitialAd.load(AdRequest.Builder(adUnitId).setOptions(options).build(), it) })
      }
  }
}
