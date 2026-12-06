package com.margelo.nitro.nitroadmob

import com.margelo.nitro.core.Callback

/** The JavaScript callbacks every full-screen ad spec declares. */
interface FullScreenAdCallbacks {
  var onAdShown: Callback<() -> Unit>?
  var onAdDismissed: Callback<() -> Unit>?
  var onAdFailedToShow: Callback<(error: AdmobError) -> Unit>?
  var onAdImpression: Callback<() -> Unit>?
  var onAdClicked: Callback<() -> Unit>?
  var onAdPaid: Callback<(value: AdmobAdValue) -> Unit>?
}
