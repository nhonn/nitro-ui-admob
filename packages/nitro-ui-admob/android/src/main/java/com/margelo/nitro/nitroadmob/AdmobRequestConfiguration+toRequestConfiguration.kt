package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.common.AgeRestrictedTreatment
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration.MaxAdContentRating
import com.google.android.libraries.ads.mobile.sdk.common.RequestConfiguration.PublisherPrivacyPersonalizationState

/** The SDK configuration; omitted fields use the SDK defaults. */
internal fun AdmobRequestConfiguration.toRequestConfiguration(): RequestConfiguration {
  val builder = RequestConfiguration.Builder()
  testDeviceIds?.let { builder.setTestDeviceIds(it.toList()) }
  builder.setMaxAdContentRating(
    when (maxAdContentRating) {
      AdmobMaxAdContentRating.GENERAL -> MaxAdContentRating.MAX_AD_CONTENT_RATING_G
      AdmobMaxAdContentRating.PARENTALGUIDANCE -> MaxAdContentRating.MAX_AD_CONTENT_RATING_PG
      AdmobMaxAdContentRating.TEEN -> MaxAdContentRating.MAX_AD_CONTENT_RATING_T
      AdmobMaxAdContentRating.MATUREAUDIENCE -> MaxAdContentRating.MAX_AD_CONTENT_RATING_MA
      null -> MaxAdContentRating.MAX_AD_CONTENT_RATING_UNSPECIFIED
    }
  )
  builder.setAgeRestrictedTreatment(
    when (ageRestrictedTreatment) {
      AdmobAgeRestrictedTreatment.CHILD -> AgeRestrictedTreatment.CHILD
      AdmobAgeRestrictedTreatment.TEEN -> AgeRestrictedTreatment.TEEN
      AdmobAgeRestrictedTreatment.UNSPECIFIED, null -> AgeRestrictedTreatment.UNSPECIFIED
    }
  )
  builder.setPublisherPrivacyPersonalizationState(
    when (personalization) {
      AdmobPersonalization.ENABLED -> PublisherPrivacyPersonalizationState.ENABLED
      AdmobPersonalization.DISABLED -> PublisherPrivacyPersonalizationState.DISABLED
      AdmobPersonalization.DEFAULT, null -> PublisherPrivacyPersonalizationState.DEFAULT
    }
  )
  return builder.build()
}
