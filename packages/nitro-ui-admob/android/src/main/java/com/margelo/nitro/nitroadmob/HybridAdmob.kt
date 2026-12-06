package com.margelo.nitro.nitroadmob

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise

@Keep
@DoNotStrip
class HybridAdmob : HybridAdmobSpec() {
  companion object : HybridAdmobSpec.Companion {
    override val isShowingFullScreenAd: Boolean
      get() = FullScreenAdSession.presentedCount.get() > 0

    override fun initialize(): Promise<Unit> {
      val start = AdmobInitializer.start()
      return Promise.async(AdmobInitializer.scope) { start.await() }
    }

    override fun setRequestConfiguration(configuration: AdmobRequestConfiguration) =
      AdmobInitializer.setRequestConfiguration(configuration.toRequestConfiguration())

    override fun testAdUnitId(format: AdmobFormat): String = format.testAdUnitId

    override fun addOnAppForegroundListener(listener: Callback<() -> Unit>): AdmobListenerSubscription =
      AppForegroundObserver.add(listener)
  }
}
