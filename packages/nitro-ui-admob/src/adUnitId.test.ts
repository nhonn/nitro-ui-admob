import { afterEach, expect, mock, test } from 'bun:test'

let os: 'ios' | 'android' = 'ios'
await mock.module('nitro-ui-core', () => ({
  Platform: {
    get OS() {
      return os
    },
    select: (values: { ios: unknown; android: unknown }) => values[os],
  },
}))
await mock.module('./Admob.nitro', () => ({
  Admob: { testAdUnitId: (format: string) => `test-${format}` },
}))

const { adUnitId } = await import('./adUnitId')
const env = { ...process.env }

afterEach(() => {
  process.env = { ...env }
  os = 'ios'
})

test('reads the key for the platform and format', () => {
  process.env.NITRO_PUBLIC_ADMOB_IOS_REWARDED_INTERSTITIAL_ID = 'ios-ri'
  process.env.NITRO_PUBLIC_ADMOB_ANDROID_APP_OPEN_ID = 'android-ao'
  expect(adUnitId('rewardedInterstitial')).toBe('ios-ri')
  os = 'android'
  expect(adUnitId('appOpen')).toBe('android-ao')
})

test('falls back to the sample ad unit outside production, empty counting as unset', () => {
  process.env.NITRO_PUBLIC_ADMOB_IOS_BANNER_ID = ''
  expect(adUnitId('banner')).toBe('test-banner')
})

test('throws in production with the missing key', () => {
  process.env.NODE_ENV = 'production'
  os = 'android'
  expect(() => adUnitId('rewardedInterstitial')).toThrow(
    'Set NITRO_PUBLIC_ADMOB_ANDROID_REWARDED_INTERSTITIAL_ID',
  )
})
