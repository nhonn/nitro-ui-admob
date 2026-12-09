package com.margelo.nitro.nitroadmob

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.google.android.libraries.ads.mobile.sdk.common.AdValue
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAd
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdRequest
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.HybridImageSpec

@Keep
@DoNotStrip
class HybridNativeAd(private val ad: NativeAd) : HybridNativeAdSpec() {
  override val expiresAt = (System.currentTimeMillis() + FullScreenAdSession.LIFETIME_MILLIS).toDouble()
  override val headline: String? = ad.headline
  override val body: String? = ad.body
  override val callToAction: String? = ad.callToAction
  override val advertiser: String? = ad.advertiser
  override val store: String? = ad.store
  override val price: String? = ad.price
  override val starRating: Double? = ad.starRating
  override val icon: HybridImageSpec? = ad.icon?.toHybridImage()
  override val mediaAspectRatio = ad.mediaContent.aspectRatio.toDouble()
  override val hasVideoContent = ad.mediaContent.hasVideoContent

  override var onAdImpression: Callback<() -> Unit>? = null
  override var onAdClicked: Callback<() -> Unit>? = null
  override var onAdPaid: Callback<(value: AdmobAdValue) -> Unit>? = null
  override var onAdOpened: Callback<() -> Unit>? = null
  override var onAdClosed: Callback<() -> Unit>? = null

  private var destroyed = false

  init {
    ad.adEventCallback =
      object : NativeAdEventCallback {
        override fun onAdImpression() = onMain { onAdImpression?.callAndForget() }

        override fun onAdClicked() = onMain { onAdClicked?.callAndForget() }

        override fun onAdPaid(value: AdValue) = onMain { onAdPaid?.callAndForget(value.toAdmobAdValue()) }

        override fun onAdShowedFullScreenContent() = onMain { onAdOpened?.callAndForget() }

        override fun onAdDismissedFullScreenContent() = onMain { onAdClosed?.callAndForget() }
      }
  }

  /** The SDK ad, for registering it with a view. */
  internal fun requireAd(): NativeAd {
    check(!destroyed) { "This ad was destroyed. Load a new ad." }
    return ad
  }

  override fun destroy() {
    if (destroyed) return
    destroyed = true
    onAdImpression = null
    onAdClicked = null
    onAdPaid = null
    onAdOpened = null
    onAdClosed = null
    ad.destroy()
  }

  companion object : HybridNativeAdSpec.Companion {
    override fun load(adUnitId: String, options: AdmobRequestOptions?): Promise<HybridNativeAdSpec> =
      Promise.async(AdmobInitializer.scope) {
        val request =
          NativeAdRequest.Builder(adUnitId, listOf(NativeAd.NativeAdType.NATIVE)).setOptions(options).build()
        HybridNativeAd(awaitNativeAd(request))
      }
  }
}
