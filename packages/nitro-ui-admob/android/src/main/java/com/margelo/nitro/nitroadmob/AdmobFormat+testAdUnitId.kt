package com.margelo.nitro.nitroadmob

/** Google's sample ad unit ID for this format on Android. */
internal val AdmobFormat.testAdUnitId: String
  get() =
    when (this) {
      AdmobFormat.BANNER -> "ca-app-pub-3940256099942544/9214589741"
      AdmobFormat.INTERSTITIAL -> "ca-app-pub-3940256099942544/1033173712"
      AdmobFormat.REWARDED -> "ca-app-pub-3940256099942544/5224354917"
      AdmobFormat.REWARDEDINTERSTITIAL -> "ca-app-pub-3940256099942544/5354046379"
      AdmobFormat.APPOPEN -> "ca-app-pub-3940256099942544/9257395921"
      AdmobFormat.NATIVE -> "ca-app-pub-3940256099942544/2247696110"
    }
