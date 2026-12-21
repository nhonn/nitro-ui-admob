---
title: Admob
description: The Google Mobile Ads SDK entry point.
---

# Admob

```ts
import { Admob } from 'nitro-ui-admob'
```

Static members for the Google Mobile Ads SDK. The AdMob app ID is read from `GADApplicationIdentifier` in `Info.plist` on iOS and from the `com.google.android.gms.ads.APPLICATION_ID` meta-data in `AndroidManifest.xml` on Android.

| Member                                                                | Description                                              |
| --------------------------------------------------------------------- | -------------------------------------------------------- |
| [`initialize()`](#initialize)                                         | Starts the SDK early. Optional.                          |
| [`setRequestConfiguration(configuration)`](#setrequestconfiguration)  | Replaces the settings of every later request.            |
| [`testAdUnitId(format)`](#testadunitid)                               | Google's sample ad unit for a format.                    |
| [`isShowingFullScreenAd`](#isshowingfullscreenad)                     | Whether a full-screen ad from this package is on screen. |
| [`addOnAppForegroundListener(listener)`](#addonappforegroundlistener) | Listens for returns from the background.                 |

## initialize

```ts
static initialize(): Promise<void>
```

Starts the Google Mobile Ads SDK. Later calls return the first result. Loading an ad starts the SDK too, so call this only to start early.

Rejects if the AdMob app ID is missing from the native app config. A failed start is not cached: the next call tries again.

## setRequestConfiguration

```ts
static setRequestConfiguration(configuration: AdmobRequestConfiguration): void
```

Replaces the settings applied to every later ad request. Call it before loading ads, for example once consent is known. It works before and after [`initialize`](#initialize). Omitted fields use the SDK defaults, so each call replaces the whole configuration.

`configuration` is an [`AdmobRequestConfiguration`](./types.md#admobrequestconfiguration). See the [request configuration guide](../guides/request-configuration.md).

## testAdUnitId

```ts
static testAdUnitId(format: AdmobFormat): string
```

Google's sample ad unit ID for `format` on the current platform. It always serves test ads. `format` is `'banner' | 'interstitial' | 'rewarded' | 'rewardedInterstitial' | 'appOpen' | 'native'`. The IDs are listed in [platform differences](../guides/platform-differences.md#googles-sample-ad-units).

## adUnitId

```ts
import { adUnitId } from 'nitro-ui-admob'

function adUnitId(format: AdmobFormat): string
```

The ad unit ID for `format` on the current platform from the app's `.env` files: `NITRO_PUBLIC_ADMOB_IOS_<FORMAT>_ID` or `NITRO_PUBLIC_ADMOB_ANDROID_<FORMAT>_ID`, where `<FORMAT>` is `BANNER`, `INTERSTITIAL`, `REWARDED`, `REWARDED_INTERSTITIAL`, `APP_OPEN` or `NATIVE`. Without the key it returns [`testAdUnitId(format)`](#testadunitid) in development builds and throws `Set <KEY> in the app's .env file.` in production builds. A standalone export, not a static on `Admob`.

## isShowingFullScreenAd

```ts
static readonly isShowingFullScreenAd: boolean
```

Whether a full-screen ad from this package is on screen: shown, and not yet dismissed or failed to show.

## addOnAppForegroundListener

```ts
static addOnAppForegroundListener(listener: () => void): AdmobListenerSubscription
```

Calls `listener` each time the app returns from the background. It is not called for the cold start. Call `remove()` on the returned [`AdmobListenerSubscription`](./types.md#admoblistenersubscription) to unregister.

```ts
const subscription = Admob.addOnAppForegroundListener(() => console.log('foreground'))
subscription.remove()
```
