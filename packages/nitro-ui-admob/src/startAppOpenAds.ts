import { Admob } from './Admob.nitro'
import { AdPreloader } from './AdPreloader'
import type { AdmobRequestOptions } from './AdmobRequestOptions'
import { AppOpenAd } from './AppOpenAd.nitro'

/** Options for {@link startAppOpenAds}. */
export interface AppOpenAdsOptions {
  /** The AdMob app open ad unit ID. */
  adUnitId: string
  /** Targeting for the ad requests. */
  requestOptions?: AdmobRequestOptions
  /** The minimum time between two app open ads, in milliseconds. Defaults to `0`. */
  minimumInterval?: number
  /** Called with each ad right before it is shown, for example to set its callbacks. */
  onWillShow?: (ad: AppOpenAd) => void
  /** Called with each failed load. Loads are retried with backoff. */
  onLoadError?: (error: unknown) => void
}

/**
 * Shows an app open ad each time the app returns from the background, following Google's guidance: the ad is
 * preloaded and replaced before it expires, nothing shows on a cold start or over another full-screen ad, and
 * `minimumInterval` caps how often ads show.
 * @returns A function that stops showing and loading app open ads.
 */
export function startAppOpenAds(options: AppOpenAdsOptions): () => void {
  const { adUnitId, requestOptions, minimumInterval = 0, onWillShow, onLoadError } = options
  const preloader = new AdPreloader(() => AppOpenAd.load(adUnitId, requestOptions), onLoadError)
  let lastShownAt = -Infinity
  preloader.start()
  const subscription = Admob.addOnAppForegroundListener(() => {
    if (Admob.isShowingFullScreenAd || Date.now() - lastShownAt < minimumInterval) return
    const ad = preloader.take()
    if (ad === undefined) return
    lastShownAt = Date.now()
    onWillShow?.(ad)
    ad.show()
  })
  return () => {
    subscription.remove()
    preloader.stop()
  }
}
