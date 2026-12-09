package com.margelo.nitro.nitroadmob

import com.google.android.libraries.ads.mobile.sdk.common.Image
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.HybridImage

/** The SDK image as a NitroUI image, or null when it has no drawable NitroUI can copy. */
internal fun Image.toHybridImage(): HybridImage? {
  val drawable = drawable ?: return null
  if (drawable.constantState == null || drawable.intrinsicWidth <= 0 || drawable.intrinsicHeight <= 0) return null
  return HybridImage.fromResource(drawable, AndroidHost.context.resources)
}
