const initialRetryDelay = 5_000
const maxRetryDelay = 300_000

/** A loaded ad that expires, such as an {@link InterstitialAd}. */
interface ExpiringAd {
  readonly expiresAt: number
}

/**
 * Keeps one full-screen ad ready. After {@link start} it loads an ad, replaces it when it expires, retries failed
 * loads with exponential backoff (5 seconds doubling up to 5 minutes), and loads the next ad when one is taken.
 *
 * ```ts
 * const interstitials = new AdPreloader(() => InterstitialAd.load(adUnitId))
 * interstitials.start()
 * // At a natural break:
 * interstitials.take()?.show()
 * ```
 */
export class AdPreloader<Ad extends ExpiringAd> {
  private readonly load: () => Promise<Ad>
  private readonly onLoadError: ((error: unknown) => void) | undefined
  private ad: Ad | undefined
  private running = false
  private loading = false
  private retryDelay = initialRetryDelay
  private timer: ReturnType<typeof setTimeout> | undefined

  /**
   * @param load Loads one ad, for example `() => InterstitialAd.load(adUnitId)`.
   * @param onLoadError Called with each failed load.
   */
  constructor(load: () => Promise<Ad>, onLoadError?: (error: unknown) => void) {
    this.load = load
    this.onLoadError = onLoadError
  }

  /** Whether {@link take} returns an ad. */
  get isReady(): boolean {
    return this.ad !== undefined && this.ad.expiresAt > Date.now()
  }

  /** Starts loading. Idempotent. */
  start(): void {
    if (this.running) return
    this.running = true
    this.fill()
  }

  /** Stops loading and drops the ready ad. */
  stop(): void {
    this.running = false
    this.ad = undefined
    this.cancelTimer()
  }

  /** Returns the ready ad, or `undefined` if none is ready, and starts loading the next one. */
  take(): Ad | undefined {
    const ad = this.isReady ? this.ad : undefined
    this.ad = undefined
    this.fill()
    return ad
  }

  private fill() {
    if (!this.running || this.loading || this.ad !== undefined) return
    this.cancelTimer()
    this.loading = true
    this.load().then(
      (ad) => {
        this.loading = false
        if (!this.running) return
        this.ad = ad
        this.retryDelay = initialRetryDelay
        this.schedule(ad.expiresAt - Date.now(), () => {
          this.ad = undefined
          this.fill()
        })
        return
      },
      (error: unknown) => {
        this.loading = false
        this.onLoadError?.(error)
        if (!this.running) return
        const delay = this.retryDelay
        this.retryDelay = Math.min(delay * 2, maxRetryDelay)
        this.schedule(delay, () => this.fill())
      },
    )
  }

  private schedule(delay: number, run: () => void) {
    this.timer = setTimeout(
      () => {
        this.timer = undefined
        run()
      },
      Math.max(0, delay),
    )
  }

  private cancelTimer() {
    if (this.timer === undefined) return
    clearTimeout(this.timer)
    this.timer = undefined
  }
}
