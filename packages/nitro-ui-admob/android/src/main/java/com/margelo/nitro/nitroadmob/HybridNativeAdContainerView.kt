package com.margelo.nitro.nitroadmob

import android.view.ViewGroup
import android.widget.FrameLayout
import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdView
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.HybridViewSpec
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState

@Keep
@DoNotStrip
class HybridNativeAdContainerView
private constructor(
  private val adView: NativeAdView,
  private val content: NativeAdContentView,
  override val nativeState: ViewState,
) : HybridNativeAdContainerViewSpec(), NativeView, ViewOperations by nativeState {
  private var media: HybridNativeAdMediaView? = null

  init {
    nativeState.bind(this)
  }

  // Children go into `content`, which lays them out at their NitroUI frames.
  override fun appendChild(child: HybridViewSpec) {
    val state = ViewState.of(child)
    (state.view.parent as? ViewGroup)?.removeView(state.view)
    content.addView(state.view)
    state.parentReference = this
  }

  override fun insertBefore(child: HybridViewSpec, beforeChild: HybridViewSpec) {
    if (child === beforeChild) return
    val state = ViewState.of(child)
    val before = ViewState.of(beforeChild)
    require(before.view.parent === content) { "beforeChild is not a child of this view." }
    (state.view.parent as? ViewGroup)?.removeView(state.view)
    content.addView(state.view, content.indexOfChild(before.view))
    state.parentReference = this
  }

  override fun removeChild(child: HybridViewSpec) {
    val state = ViewState.of(child)
    require(state.parentReference === this) { "Cannot remove a view from another parent." }
    content.removeView(state.view)
    state.parentReference = null
  }

  override fun setAssetView(asset: NativeAdAsset, view: HybridViewSpec?) {
    val native = view?.let { ViewState.of(it).view }
    when (asset) {
      NativeAdAsset.HEADLINE -> adView.headlineView = native
      NativeAdAsset.BODY -> adView.bodyView = native
      NativeAdAsset.CALLTOACTION -> adView.callToActionView = native
      NativeAdAsset.ICON -> adView.iconView = native
      NativeAdAsset.ADVERTISER -> adView.advertiserView = native
      NativeAdAsset.STORE -> adView.storeView = native
      NativeAdAsset.PRICE -> adView.priceView = native
      NativeAdAsset.STARRATING -> adView.starRatingView = native
    }
  }

  override fun setMediaView(view: HybridNativeAdMediaViewSpec?) {
    val next = view?.let { it as? HybridNativeAdMediaView ?: error("Expected a NativeAdMediaView.") }
    if (next !== media) media?.clearMedia()
    media = next
  }

  override fun registerAd(nativeAd: HybridNativeAdSpec) {
    val ad = (nativeAd as? HybridNativeAd ?: error("Expected a NativeAd from NativeAd.load.")).requireAd()
    val media = media
    adView.registerNativeAd(ad, media?.mediaView)
    // NitroUI lays views out with explicit calls; the SDK just added its AdChoices overlay and the media content.
    nativeState.setFrame(nativeState.layoutFrame)
    media?.nativeState?.let { it.setFrame(it.layoutFrame) }
  }

  override fun unregisterAd() {
    adView.headlineView = null
    adView.bodyView = null
    adView.callToActionView = null
    adView.iconView = null
    adView.advertiserView = null
    adView.storeView = null
    adView.priceView = null
    adView.starRatingView = null
    media?.clearMedia()
    media = null
    adView.destroy()
  }

  companion object : HybridNativeAdContainerViewSpec.Companion {
    override fun constructor(): HybridNativeAdContainerView {
      val adView = NativeAdView(AndroidHost.context)
      adView.clipChildren = false
      val content = NativeAdContentView(AndroidHost.context)
      adView.addView(
        content,
        FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT),
      )
      return HybridNativeAdContainerView(adView, content, ViewState(adView))
    }
  }
}
