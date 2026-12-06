package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.common.AdValue
import com.google.android.libraries.ads.mobile.sdk.common.PrecisionType

internal fun AdValue.toAdmobAdValue() =
  AdmobAdValue(
    valueMicros.toDouble(),
    currencyCode,
    when (precisionType) {
      PrecisionType.ESTIMATED -> AdmobAdValuePrecision.ESTIMATED
      PrecisionType.PUBLISHER_PROVIDED -> AdmobAdValuePrecision.PUBLISHERPROVIDED
      PrecisionType.PRECISE -> AdmobAdValuePrecision.PRECISE
      else -> AdmobAdValuePrecision.UNKNOWN
    },
  )
