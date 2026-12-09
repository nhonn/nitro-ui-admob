---
title: Quick start
description: Show a banner and an interstitial with Google's test ad units.
---

This page shows a banner and an interstitial with Google's sample ad units, which always serve test ads. It assumes you finished [installation](/docs/getting-started/installation) and [native setup](/docs/getting-started/native-setup).

## 1. Configure requests

Call [`Admob.setRequestConfiguration`](/docs/api/admob#setrequestconfiguration) once, before loading ads, for example after consent is known:

```ts
import { Admob } from 'nitro-ui-admob'

Admob.setRequestConfiguration({ maxAdContentRating: 'teen' })
```

Starting the SDK is optional: the first `load()` or banner request starts it. Call [`Admob.initialize()`](/docs/api/admob#initialize) to start it early.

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

The default size, `anchoredAdaptive`, takes the full laid-out width and the height the SDK picks. See [banner ads](/docs/guides/banner-ads).

## 3. Show an interstitial

Keep one interstitial loaded with [`AdPreloader`](/docs/api/ad-preloader) and show it at a natural break:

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

Replace `Admob.testAdUnitId(...)` with the ad unit IDs from the AdMob console before release. Keep test ads on your own devices with [`testDeviceIds`](/docs/guides/request-configuration#test-devices).

## Next

- [Full-screen ads](/docs/guides/full-screen-ads): the load, show, dismiss lifecycle.
- [Rewarded ads](/docs/guides/rewarded-ads): rewards and server-side verification.
- [App open ads](/docs/guides/app-open-ads): one call with `startAppOpenAds`.
