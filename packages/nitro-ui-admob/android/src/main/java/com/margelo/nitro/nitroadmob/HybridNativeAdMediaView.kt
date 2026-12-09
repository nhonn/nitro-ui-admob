package com.margelo.nitro.nitroadmob

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.google.android.libraries.ads.mobile.sdk.nativead.MediaView
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState

@Keep
@DoNotStrip
class HybridNativeAdMediaView private constructor(override val nativeState: ViewState) :
  HybridNativeAdMediaViewSpec(), NativeView, ViewOperations by nativeState {
  val mediaView: MediaView
    get() = nativeState.view as MediaView

  // The SDK renders the media as child views; it never sets `mediaContent` on registration.
  override val hasMediaContent: Boolean
    get() = mediaView.childCount > 0

  /** Drops the media the SDK rendered here; it only manages the media view it was last registered with. */
  fun clearMedia() {
    mediaView.removeAllViews()
  }

  init {
    nativeState.bind(this)
  }

  companion object : HybridNativeAdMediaViewSpec.Companion {
    override fun constructor(): HybridNativeAdMediaView =
      HybridNativeAdMediaView(ViewState(MediaView(AndroidHost.context)))
  }
}
