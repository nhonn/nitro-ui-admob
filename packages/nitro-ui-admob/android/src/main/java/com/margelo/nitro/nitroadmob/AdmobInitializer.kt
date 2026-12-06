package com.margelo.nitro.nitroadmob

import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import com.google.android.libraries.ads.mobile.sdk.MobileAds
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration
import com.google.android.libraries.ads.mobile.sdk.initialization.InitializationConfig
import com.margelo.nitro.renderer.AndroidHost
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Deferred
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.async

/** Starts the Google Mobile Ads SDK once and owns the request configuration. A failed start is retried by the next call. */
internal object AdmobInitializer {
  private const val APP_ID_KEY = "com.google.android.gms.ads.APPLICATION_ID"

  val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
  private var started: Deferred<Unit>? = null
  private var configuration: RequestConfiguration? = null

  /** Returns the in-flight or finished start, or starts the SDK. */
  @Synchronized
  fun start(): Deferred<Unit> {
    started?.let { return it }
    val context = AndroidHost.context.applicationContext
    val deferred = scope.async<Unit> {
      val config = InitializationConfig.Builder(readAppId(context))
      currentConfiguration()?.let { config.setRequestConfiguration(it) }
      // The two-argument overload initializes synchronously on this worker thread.
      MobileAds.initialize(context, config.build())
      // Applies a configuration set while the SDK was starting.
      currentConfiguration()?.let { MobileAds.setRequestConfiguration(it) }
    }
    started = deferred
    deferred.invokeOnCompletion { error -> if (error != null) clear(deferred) }
    return deferred
  }

  suspend fun await() = start().await()

  /** Applies [configuration] to every later request, now if the SDK is running, otherwise once it starts. */
  @Synchronized
  fun setRequestConfiguration(configuration: RequestConfiguration) {
    this.configuration = configuration
    if (MobileAds.isInitialized) MobileAds.setRequestConfiguration(configuration)
  }

  @Synchronized
  private fun currentConfiguration() = configuration

  @Synchronized
  private fun clear(deferred: Deferred<Unit>) {
    if (started === deferred) started = null
  }

  private fun readAppId(context: Context): String {
    val packageManager = context.packageManager
    val info =
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        packageManager.getApplicationInfo(
          context.packageName,
          PackageManager.ApplicationInfoFlags.of(PackageManager.GET_META_DATA.toLong()),
        )
      } else {
        @Suppress("DEPRECATION")
        packageManager.getApplicationInfo(context.packageName, PackageManager.GET_META_DATA)
      }
    val appId = info.metaData?.getString(APP_ID_KEY)
    check(!appId.isNullOrEmpty()) {
      "Add <meta-data android:name=\"$APP_ID_KEY\" android:value=\"ca-app-pub-…\"/> to the <application> element of AndroidManifest.xml."
    }
    return appId
  }
}
