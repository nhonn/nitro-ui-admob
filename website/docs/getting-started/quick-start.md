---
title: Quick start
description: Show a banner and an interstitial with Google's test ad units.
---

# Quick start

This page shows a banner and an interstitial with Google's sample ad units, which always serve test ads. It assumes you finished [installation](./installation.md) and [native setup](./native-setup.md).

## 1. Configure requests

Call [`Admob.setRequestConfiguration`](../api/admob.md#setrequestconfiguration) once, before loading ads, for example after consent is known:

```ts
import { Admob } from 'nitro-ui-admob'

Admob.setRequestConfiguration({ maxAdContentRating: 'teen' })
```

Starting the SDK is optional: the first `load()` or banner request starts it. Call [`Admob.initialize()`](../api/admob.md#initialize) to start it early.

## 2. Show a banner

```tsx
import { Admob, BannerAd } from 'nitro-ui-admob'

function Footer() {
  return (
    <BannerAd
      adUnitId={Admob.testAdUnitId('banner')}
      onAdFailedToLoad={(error) => console.warn(error.message)}
    />
  )
}
```

The default size, `anchoredAdaptive`, takes the full laid-out width and the height the SDK picks. See [banner ads](../guides/banner-ads.md).

## 3. Show an interstitial

Keep one interstitial loaded with [`AdPreloader`](../api/ad-preloader.md) and show it at a natural break:

```ts
import { AdPreloader, Admob, InterstitialAd } from 'nitro-ui-admob'

const interstitials = new AdPreloader(() => InterstitialAd.load(Admob.testAdUnitId('interstitial')))
interstitials.start()

function onLevelComplete() {
  const ad = interstitials.take()
  if (ad === undefined) return // none ready yet
  ad.onAdDismissed = () => console.log('dismissed')
  ad.show()
}
```

`take()` returns `undefined` until an ad has loaded, and starts loading the next one.

## 4. Use your own ad units

Replace `Admob.testAdUnitId(...)` with the ad unit IDs from the AdMob console before release. Keep test ads on your own devices with [`testDeviceIds`](../guides/request-configuration.md#test-devices).

## Next

- [Native ads](../guides/native-ads.md): lay out ads with your own views.
- [Full-screen ads](../guides/full-screen-ads.md): the load, show, dismiss lifecycle.
- [Rewarded ads](../guides/rewarded-ads.md): rewards and server-side verification.
- [App open ads](../guides/app-open-ads.md): one call with `startAppOpenAds`.
