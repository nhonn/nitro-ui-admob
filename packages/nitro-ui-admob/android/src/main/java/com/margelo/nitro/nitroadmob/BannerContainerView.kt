package com.margelo.nitro.nitroadmob

import android.content.Context
import android.view.ViewGroup

/**
 * Holds the SDK banner centered at its ad size. NitroUI positions views with explicit layout calls, so a child's
 * `requestLayout()` may never reach a layout pass; the banner is measured and laid out here instead.
 */
internal class BannerContainerView(context: Context) : ViewGroup(context) {
  private var bannerWidth = 0
  private var bannerHeight = 0

  /** Sets the banner size in pixels and lays it out. */
  fun setBannerSize(width: Int, height: Int) {
    bannerWidth = width
    bannerHeight = height
    layoutBanner()
  }

  override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) = layoutBanner()

  fun layoutBanner() {
    val banner = getChildAt(0) ?: return
    banner.measure(
      MeasureSpec.makeMeasureSpec(bannerWidth, MeasureSpec.EXACTLY),
      MeasureSpec.makeMeasureSpec(bannerHeight, MeasureSpec.EXACTLY),
    )
    val left = (width - bannerWidth) / 2
    val top = (height - bannerHeight) / 2
    banner.layout(left, top, left + bannerWidth, top + bannerHeight)
  }
}
