package com.margelo.nitro.nitroadmob

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.google.android.libraries.ads.mobile.sdk.banner.AdSize
import com.google.android.libraries.ads.mobile.sdk.banner.AdView
import com.google.android.libraries.ads.mobile.sdk.banner.BannerAd
import com.google.android.libraries.ads.mobile.sdk.banner.BannerAdEventCallback
import com.google.android.libraries.ads.mobile.sdk.banner.BannerAdRequest
import com.google.android.libraries.ads.mobile.sdk.common.AdLoadCallback
import com.google.android.libraries.ads.mobile.sdk.common.AdValue
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.Frame
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState
import kotlin.math.floor
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Keep
@DoNotStrip
class HybridBannerAdView
private constructor(
  private val container: BannerContainerView,
  override val nativeState: ViewState,
) : HybridBannerAdViewSpec(), NativeView, ViewOperations by nativeState {
  override var adUnitId = ""
  override var size = BannerAdSize.ANCHOREDADAPTIVE
  override var requestOptions: AdmobRequestOptions? = null
    set(value) {
      if (value != field) requestOptionsVersion++
      field = value
    }
  override var onAdLoaded: Callback<(dimensions: BannerAdDimensions) -> Unit>? = null
  override var onAdFailedToLoad: Callback<(error: AdmobError) -> Unit>? = null
  override var onAdImpression: Callback<() -> Unit>? = null
  override var onAdClicked: Callback<() -> Unit>? = null
  override var onAdPaid: Callback<(value: AdmobAdValue) -> Unit>? = null
  override var onAdOpened: Callback<() -> Unit>? = null
  override var onAdClosed: Callback<() -> Unit>? = null
  override var onSizeChange: Callback<(dimensions: BannerAdDimensions) -> Unit>? = null

  private var adView: AdView? = null
  private var containerWidth = 0.0
  private var requestKey: String? = null
  private var requestOptionsVersion = 0
  private var destroyed = false

  init {
    nativeState.bind(this)
  }

  override fun setFrame(frame: Frame) {
    nativeState.setFrame(frame)
    containerWidth = frame.width
    reloadIfNeeded()
  }

  override fun afterUpdate() {
    nativeState.afterUpdate()
    reloadIfNeeded()
  }

  override fun destroy() {
    if (destroyed) return
    destroyed = true
    onAdLoaded = null
    onAdFailedToLoad = null
    onAdImpression = null
    onAdClicked = null
    onAdPaid = null
    onAdOpened = null
    onAdClosed = null
    onSizeChange = null
    releaseAdView()
  }

  /** Requests a new ad when the ad unit, size or, for adaptive banners, the laid-out width changed. */
  private fun reloadIfNeeded() {
    if (destroyed || adUnitId.isEmpty()) return
    val width = floor(containerWidth).toInt()
    val key =
      if (size == BannerAdSize.ANCHOREDADAPTIVE) {
        if (width <= 0) return
        "$adUnitId|$size|$requestOptionsVersion|$width"
      } else {
        "$adUnitId|$size|$requestOptionsVersion"
      }
    if (key == requestKey) return
    requestKey = key
    val adUnitId = adUnitId
    val size = size
    val requestOptions = requestOptions
    AdmobInitializer.scope.launch {
      val failure = runCatching { AdmobInitializer.await() }.exceptionOrNull()
      withContext(Dispatchers.Main) {
        if (destroyed || requestKey != key) return@withContext
        if (failure != null) {
          onAdFailedToLoad?.callAndForget(AdmobError("initialization-failed", failure.message ?: failure.toString()))
          return@withContext
        }
        val adSize =
          size.toFixedAdSize() ?: AdSize.getLargeAnchoredAdaptiveBannerAdSize(container.context, width)
        load(adUnitId, adSize, requestOptions)
      }
    }
  }

  private fun load(adUnitId: String, adSize: AdSize, requestOptions: AdmobRequestOptions?) {
    releaseAdView()
    val context = container.context
    val adView = AdView(AndroidHost.context)
    this.adView = adView
    container.addView(adView)
    container.setBannerSize(adSize.getWidthInPixels(context), adSize.getHeightInPixels(context))
    onSizeChange?.callAndForget(adSize.toDimensions())
    adView.loadAd(
      BannerAdRequest.Builder(adUnitId, adSize).setOptions(requestOptions).build(),
      object : AdLoadCallback<BannerAd> {
        override fun onAdLoaded(ad: BannerAd) {
          ad.adEventCallback =
            object : BannerAdEventCallback {
              override fun onAdImpression() = onMain { onAdImpression?.callAndForget() }

              override fun onAdClicked() = onMain { onAdClicked?.callAndForget() }

              override fun onAdPaid(value: AdValue) = onMain { onAdPaid?.callAndForget(value.toAdmobAdValue()) }

              override fun onAdShowedFullScreenContent() = onMain { onAdOpened?.callAndForget() }

              override fun onAdDismissedFullScreenContent() = onMain { onAdClosed?.callAndForget() }
            }
          onMain {
            if (this@HybridBannerAdView.adView !== adView) return@onMain
            container.layoutBanner()
            onAdLoaded?.callAndForget(adSize.toDimensions())
          }
        }

        override fun onAdFailedToLoad(adError: LoadAdError) = onMain {
          if (this@HybridBannerAdView.adView !== adView) return@onMain
          onAdFailedToLoad?.callAndForget(AdmobError(adError.code.name, adError.message))
        }
      },
    )
  }

  private fun releaseAdView() {
    val adView = adView ?: return
    this.adView = null
    container.removeView(adView)
    adView.destroy()
  }

  private fun AdSize.toDimensions() = BannerAdDimensions(width.toDouble(), height.toDouble())

  companion object : HybridBannerAdViewSpec.Companion {
    override fun constructor(): HybridBannerAdView {
      val container = BannerContainerView(AndroidHost.context)
      return HybridBannerAdView(container, ViewState(container))
    }
  }
}
