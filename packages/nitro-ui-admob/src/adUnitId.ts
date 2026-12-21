import { Platform } from 'nitro-ui-core'
import { Admob } from './Admob.nitro'
import type { AdmobFormat } from './AdmobFormat'

// Every read is written out in full: the bundler inlines only literal `process.env.NITRO_PUBLIC_*` reads.
function envAdUnitIds(): Record<AdmobFormat, string | undefined> {
  return Platform.select({
    ios: {
      banner: process.env.NITRO_PUBLIC_ADMOB_IOS_BANNER_ID,
      interstitial: process.env.NITRO_PUBLIC_ADMOB_IOS_INTERSTITIAL_ID,
      rewarded: process.env.NITRO_PUBLIC_ADMOB_IOS_REWARDED_ID,
      rewardedInterstitial: process.env.NITRO_PUBLIC_ADMOB_IOS_REWARDED_INTERSTITIAL_ID,
      appOpen: process.env.NITRO_PUBLIC_ADMOB_IOS_APP_OPEN_ID,
      native: process.env.NITRO_PUBLIC_ADMOB_IOS_NATIVE_ID,
    },
    android: {
      banner: process.env.NITRO_PUBLIC_ADMOB_ANDROID_BANNER_ID,
      interstitial: process.env.NITRO_PUBLIC_ADMOB_ANDROID_INTERSTITIAL_ID,
      rewarded: process.env.NITRO_PUBLIC_ADMOB_ANDROID_REWARDED_ID,
      rewardedInterstitial: process.env.NITRO_PUBLIC_ADMOB_ANDROID_REWARDED_INTERSTITIAL_ID,
      appOpen: process.env.NITRO_PUBLIC_ADMOB_ANDROID_APP_OPEN_ID,
      native: process.env.NITRO_PUBLIC_ADMOB_ANDROID_NATIVE_ID,
    },
  })
}

/** The `.env` key {@link adUnitId} reads for `format` on the current platform, e.g. `NITRO_PUBLIC_ADMOB_IOS_APP_OPEN_ID`. */
function envKey(format: AdmobFormat): string {
  const name = format.replace(/[A-Z]/g, (letter) => `_${letter}`).toUpperCase()
  return `NITRO_PUBLIC_ADMOB_${Platform.OS.toUpperCase()}_${name}_ID`
}

/**
 * The ad unit ID for `format` on the current platform, from the app's `.env` files:
 * `NITRO_PUBLIC_ADMOB_IOS_<FORMAT>_ID` or `NITRO_PUBLIC_ADMOB_ANDROID_<FORMAT>_ID`, where `<FORMAT>` is `BANNER`,
 * `INTERSTITIAL`, `REWARDED`, `REWARDED_INTERSTITIAL`, `APP_OPEN` or `NATIVE`. Without one, development builds get
 * Google's sample ad unit ({@link Admob.testAdUnitId}).
 * @throws In production builds, if the key is not set.
 */
export function adUnitId(format: AdmobFormat): string {
  const id = envAdUnitIds()[format]
  if (id) return id
  if (process.env.NODE_ENV === 'production') {
    throw new Error(`Set ${envKey(format)} in the app's .env file.`)
  }
  return Admob.testAdUnitId(format)
}
