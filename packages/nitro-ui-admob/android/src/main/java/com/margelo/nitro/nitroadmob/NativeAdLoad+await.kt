package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAd
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdLoader
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdLoaderCallback
import com.google.android.libraries.ads.mobile.sdk.nativead.NativeAdRequest
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException
import kotlinx.coroutines.suspendCancellableCoroutine

/** Starts the SDK if needed, then loads one native ad. Load failures throw `"<code>: <message>"`. */
internal suspend fun awaitNativeAd(request: NativeAdRequest): NativeAd {
  AdmobInitializer.await()
  return suspendCancellableCoroutine { continuation ->
    NativeAdLoader.load(
      request,
      object : NativeAdLoaderCallback {
        override fun onNativeAdLoaded(nativeAd: NativeAd) {
          continuation.resume(nativeAd)
        }

        override fun onAdFailedToLoad(adError: LoadAdError) {
          continuation.resumeWithException(IllegalStateException("${adError.code.name}: ${adError.message}"))
        }
      },
    )
  }
}
