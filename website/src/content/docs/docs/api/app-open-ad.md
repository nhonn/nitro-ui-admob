---
title: AppOpenAd
description: A full-screen ad shown when the app comes to the foreground.
---

```ts
import { AppOpenAd } from 'nitro-ui-admob'
```

A full-screen ad shown when the app comes to the foreground. Each loaded ad can be shown once, within four hours of loading. Most apps use [`startAppOpenAds`](/docs/api/start-app-open-ads) instead of this class directly. Guide: [app open ads](/docs/guides/app-open-ads).

| Member                                           | Description                                                                                    |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [`load(adUnitId, options?)`](#load)              | Loads an ad.                                                                                   |
| [`expiresAt`](#expiresat)                        | When the ad expires, four hours after loading.                                                 |
| [`show()`](/docs/api/interstitial-ad#show)       | Presents the ad once; throws if shown or expired.                                              |
| [Callbacks](/docs/api/interstitial-ad#callbacks) | `onAdShown`, `onAdDismissed`, `onAdFailedToShow`, `onAdImpression`, `onAdClicked`, `onAdPaid`. |

## load

```ts
static load(adUnitId: string, options?: AdmobRequestOptions): Promise<AppOpenAd>
```

Loads an ad, starting the SDK if needed. `options` is an [`AdmobRequestOptions`](/docs/api/types#admobrequestoptions). Rejects with `"<code>: <message>"` from the SDK.

## expiresAt

```ts
readonly expiresAt: number
```

When the ad expires, in milliseconds since the Unix epoch: four hours after loading.

`show()` and the callbacks behave as on [`InterstitialAd`](/docs/api/interstitial-ad).
