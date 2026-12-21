---
slug: /
title: Overview
description: Google Mobile Ads (AdMob) for NitroUI apps.
---

# nitro-ui-admob

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps: banner, native, interstitial, rewarded, rewarded interstitial and app open ads. It uses the Google Mobile Ads SDK 13 on iOS (Swift Package Manager) and the GMA Next-Gen SDK on Android, and is built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.137`).

```sh
bun add nitro-ui-admob
```

## What it covers

| Capability               | API                                                                                   | Guide                                                      |
| ------------------------ | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Banner ads               | [`<BannerAd>`](./api/banner-ad.md)                                                    | [Banner ads](./guides/banner-ads.md)                       |
| Native ads               | [`NativeAd`](./api/native-ad.md), [`<NativeAdView>`](./api/native-ad-view.md)         | [Native ads](./guides/native-ads.md)                       |
| Interstitial ads         | [`InterstitialAd`](./api/interstitial-ad.md)                                          | [Full-screen ads](./guides/full-screen-ads.md)             |
| Rewarded ads             | [`RewardedAd`](./api/rewarded-ad.md)                                                  | [Rewarded ads](./guides/rewarded-ads.md)                   |
| Rewarded interstitials   | [`RewardedInterstitialAd`](./api/rewarded-interstitial-ad.md)                         | [Rewarded ads](./guides/rewarded-ads.md)                   |
| App open ads             | [`AppOpenAd`](./api/app-open-ad.md), [`startAppOpenAds`](./api/start-app-open-ads.md) | [App open ads](./guides/app-open-ads.md)                   |
| Keeping an ad ready      | [`AdPreloader`](./api/ad-preloader.md)                                                | [Preloading](./guides/preloading.md)                       |
| Test devices and privacy | [`Admob.setRequestConfiguration`](./api/admob.md#setrequestconfiguration)             | [Request configuration](./guides/request-configuration.md) |
| Revenue reporting        | `onAdPaid` on every format                                                            | [Revenue](./guides/revenue.md)                             |

## Requirements

| Requirement                          | Version                                                                       |
| ------------------------------------ | ----------------------------------------------------------------------------- |
| `nitro-ui-core`, `nitro-ui-renderer` | 0.7.0 or later (peer dependencies)                                            |
| `react`                              | 19 or later (peer dependency)                                                 |
| `nitro-core`                         | `1.0.0-alpha.nightly.137.gd4793c40b8b8`, exactly                              |
| iOS                                  | 16 or later; Google Mobile Ads SDK 13.13.0 or later via Swift Package Manager |
| Android                              | GMA Next-Gen SDK (`ads-mobile-sdk`) 1.7.0                                     |

Consent (UMP) and the App Tracking Transparency prompt are not part of this package. Gather consent with a separate package first, then pass the outcome to [`Admob.setRequestConfiguration`](./api/admob.md#setrequestconfiguration) and load ads.

## Next steps

1. [Install the package](./getting-started/installation.md).
2. [Add your AdMob app ID](./getting-started/native-setup.md) to `Info.plist` and `AndroidManifest.xml`.
3. [Show a test ad](./getting-started/quick-start.md).
