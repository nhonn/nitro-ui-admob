package com.margelo.nitro.nitroadmob

import androidx.lifecycle.DefaultLifecycleObserver
import androidx.lifecycle.LifecycleOwner
import androidx.lifecycle.ProcessLifecycleOwner
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget

/** Calls listeners each time the app returns from the background. Main thread only. */
internal object AppForegroundObserver : DefaultLifecycleObserver {
  private val listeners = LinkedHashSet<Callback<() -> Unit>>()
  private var registered = false
  // The first ON_START after registering is a replay or the cold start, not a return from the background.
  private var skipStart = true

  fun add(listener: Callback<() -> Unit>): AdmobListenerSubscription {
    if (!registered) {
      registered = true
      ProcessLifecycleOwner.get().lifecycle.addObserver(this)
    }
    listeners.add(listener)
    val remove: Callback<() -> Unit> =
      Callback.native {
        onMain { listeners.remove(listener) }
        Unit
      }
    return AdmobListenerSubscription(remove)
  }

  override fun onStart(owner: LifecycleOwner) {
    if (skipStart) {
      skipStart = false
      return
    }
    for (listener in listeners.toList()) listener.callAndForget()
  }
}
