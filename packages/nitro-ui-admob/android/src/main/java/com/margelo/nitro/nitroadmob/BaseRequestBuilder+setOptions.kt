package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.common.BaseRequestBuilder

/** Adds the targeting in [options] to this request. */
internal fun <T : BaseRequestBuilder<T>> T.setOptions(options: AdmobRequestOptions?): T {
  if (options == null) return this
  options.keywords?.forEach { addKeyword(it) }
  options.contentUrl?.let { setContentUrl(it) }
  options.neighboringContentUrls?.let { setNeighboringContentUrls(it.toSet()) }
  return this
}
