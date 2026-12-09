package com.margelo.nitro.nitroadmob

import android.content.Context
import android.view.ViewGroup
import com.margelo.nitro.renderer.ViewState
import kotlin.math.roundToInt

/**
 * Holds the NitroUI children of a native ad view at their layout frames. The SDK's `NativeAdView` is a final
 * `FrameLayout` and would lay them out itself.
 */
internal class NativeAdContentView(context: Context) : ViewGroup(context) {
  init {
    clipChildren = false
    clipToPadding = false
  }

  override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
    setMeasuredDimension(MeasureSpec.getSize(widthMeasureSpec), MeasureSpec.getSize(heightMeasureSpec))
    for (index in 0 until childCount) {
      val child = getChildAt(index)
      val state = child.tag as ViewState
      val width = (state.layoutFrame.width * state.density).roundToInt().coerceAtLeast(0)
      val height = (state.layoutFrame.height * state.density).roundToInt().coerceAtLeast(0)
      child.measure(
        MeasureSpec.makeMeasureSpec(width, MeasureSpec.EXACTLY),
        MeasureSpec.makeMeasureSpec(height, MeasureSpec.EXACTLY),
      )
    }
  }

  override fun onLayout(changed: Boolean, l: Int, t: Int, r: Int, b: Int) {
    for (index in 0 until childCount) {
      val child = getChildAt(index)
      val state = child.tag as ViewState
      val x = (state.layoutFrame.x * state.density).roundToInt()
      val y = (state.layoutFrame.y * state.density).roundToInt()
      child.layout(x, y, x + child.measuredWidth, y + child.measuredHeight)
    }
  }
}
