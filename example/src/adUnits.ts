import { Admob, type AdmobFormat } from 'nitro-ui-admob'
import { Platform } from 'nitro-ui-core'

import * as env from './env'

// Compiled in from .env by scripts/env.ts; a format without an ID uses Google's sample ad unit.
const adUnitIds: Record<AdmobFormat, string | undefined> = Platform.select({
  ios: {
    banner: env.ADMOB_IOS_BANNER_ID,
    interstitial: env.ADMOB_IOS_INTERSTITIAL_ID,
    rewarded: env.ADMOB_IOS_REWARDED_ID,
    rewardedInterstitial: env.ADMOB_IOS_REWARDED_INTERSTITIAL_ID,
    appOpen: env.ADMOB_IOS_APP_OPEN_ID,
    native: env.ADMOB_IOS_NATIVE_ID,
  },
  android: {
    banner: env.ADMOB_ANDROID_BANNER_ID,
    interstitial: env.ADMOB_ANDROID_INTERSTITIAL_ID,
    rewarded: env.ADMOB_ANDROID_REWARDED_ID,
    rewardedInterstitial: env.ADMOB_ANDROID_REWARDED_INTERSTITIAL_ID,
    appOpen: env.ADMOB_ANDROID_APP_OPEN_ID,
    native: env.ADMOB_ANDROID_NATIVE_ID,
  },
})

export function adUnitId(format: AdmobFormat): string {
  return adUnitIds[format] ?? Admob.testAdUnitId(format)
}
