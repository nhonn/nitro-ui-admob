---
title: nitro-ui-admob
sidebar:
  label: Overview
description: Google Mobile Ads (AdMob) for NitroUI apps.
---

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps: banner, interstitial, rewarded, rewarded interstitial and app open ads. It uses the Google Mobile Ads SDK 13 on iOS (Swift Package Manager) and the GMA Next-Gen SDK on Android, and is built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.138`).

```sh
bun add nitro-ui-admob
```

## What it covers

| Capability               | API                                                                                     | Guide                                                       |
| ------------------------ | --------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Banner ads               | [`<BannerAd>`](/docs/api/banner-ad)                                                     | [Banner ads](/docs/guides/banner-ads)                       |
| Interstitial ads         | [`InterstitialAd`](/docs/api/interstitial-ad)                                           | [Full-screen ads](/docs/guides/full-screen-ads)             |
| Rewarded ads             | [`RewardedAd`](/docs/api/rewarded-ad)                                                   | [Rewarded ads](/docs/guides/rewarded-ads)                   |
| Rewarded interstitials   | [`RewardedInterstitialAd`](/docs/api/rewarded-interstitial-ad)                          | [Rewarded ads](/docs/guides/rewarded-ads)                   |
| App open ads             | [`AppOpenAd`](/docs/api/app-open-ad), [`startAppOpenAds`](/docs/api/start-app-open-ads) | [App open ads](/docs/guides/app-open-ads)                   |
| Keeping an ad ready      | [`AdPreloader`](/docs/api/ad-preloader)                                                 | [Preloading](/docs/guides/preloading)                       |
| Test devices and privacy | [`Admob.setRequestConfiguration`](/docs/api/admob#setrequestconfiguration)              | [Request configuration](/docs/guides/request-configuration) |
| Revenue reporting        | `onAdPaid` on every format                                                              | [Revenue](/docs/guides/revenue)                             |

## Requirements

| Requirement         | Version                                                                       |
| ------------------- | ----------------------------------------------------------------------------- |
| `nitro-ui-renderer` | 0.3.0 or later (peer dependency)                                              |
| `react`             | 19 or later (peer dependency)                                                 |
| `nitro-core`        | `1.0.0-alpha.nightly.138.g43e09c161101`, exactly                              |
| iOS                 | 16 or later; Google Mobile Ads SDK 13.13.0 or later via Swift Package Manager |
| Android             | GMA Next-Gen SDK (`ads-mobile-sdk`) 1.7.0                                     |

Consent (UMP) and the App Tracking Transparency prompt are not part of this package. Gather consent with a separate package first, then pass the outcome to [`Admob.setRequestConfiguration`](/docs/api/admob#setrequestconfiguration) and load ads.

## Next steps

1. [Install the package](/docs/getting-started/installation) and align `nitro-core`.
2. [Add your AdMob app ID](/docs/getting-started/native-setup) to `Info.plist` and `AndroidManifest.xml`.
3. [Show a test ad](/docs/getting-started/quick-start).
