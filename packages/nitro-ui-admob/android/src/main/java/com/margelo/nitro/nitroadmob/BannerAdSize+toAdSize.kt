package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.banner.AdSize

/** The SDK size of a fixed-size banner, or `null` for `anchoredAdaptive`, which depends on the laid-out width. */
internal fun BannerAdSize.toFixedAdSize(): AdSize? =
  when (this) {
    BannerAdSize.ANCHOREDADAPTIVE -> null
    BannerAdSize.BANNER -> AdSize.BANNER
    BannerAdSize.LARGEBANNER -> AdSize.LARGE_BANNER
    BannerAdSize.MEDIUMRECTANGLE -> AdSize.MEDIUM_RECTANGLE
    BannerAdSize.FULLBANNER -> AdSize.FULL_BANNER
    BannerAdSize.LEADERBOARD -> AdSize.LEADERBOARD
  }
