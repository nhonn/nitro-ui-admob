package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.common.AdLoadCallback
import com.google.android.libraries.ads.mobile.sdk.common.LoadAdError
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException
import kotlinx.coroutines.suspendCancellableCoroutine

/** Starts the SDK if needed, then runs an SDK single-load call. Load failures throw `"<code>: <message>"`. */
internal suspend fun <T : Any> awaitAd(load: (AdLoadCallback<T>) -> Unit): T {
  AdmobInitializer.await()
  return suspendCancellableCoroutine { continuation ->
    load(
      object : AdLoadCallback<T> {
        override fun onAdLoaded(ad: T) {
          continuation.resume(ad)
        }

        override fun onAdFailedToLoad(adError: LoadAdError) {
          continuation.resumeWithException(IllegalStateException("${adError.code.name}: ${adError.message}"))
        }
      }
    )
  }
}
