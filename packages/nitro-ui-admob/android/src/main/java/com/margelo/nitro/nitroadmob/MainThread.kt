package com.margelo.nitro.nitroadmob

import android.os.Handler
import android.os.Looper

private val mainHandler = Handler(Looper.getMainLooper())

/** Runs [block] on the main thread: inline when already there, otherwise posted. */
internal fun onMain(block: () -> Unit) {
  if (Looper.myLooper() == Looper.getMainLooper()) block() else mainHandler.post(block)
}
