---
title: Example app
description: The NitroUI app in example/ that shows each ad format.
---

# Example app

[`example/`](https://github.com/nhonn/nitro-ui-admob/tree/master/example) is a NitroUI app that shows each ad format with Google's test ad units. It also holds the native harness tests.

## Run it

From the repo root:

```sh
bun install
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```

## What it shows

[`example/src/App.tsx`](https://github.com/nhonn/nitro-ui-admob/blob/master/example/src/App.tsx):

| Feature                   | How                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| Request configuration     | `Admob.setRequestConfiguration({ maxAdContentRating: 'general' })`, then `Admob.initialize()`. |
| Interstitial and rewarded | Two `AdPreloader`s, shown from buttons with `take()`.                                          |
| Rewarded interstitial     | Loaded on tap with `keywords` and server-side verification options.                            |
| App open ads              | `startAppOpenAds`; background and reopen the app to see one.                                   |
| Native ad                 | `NativeAd.load`, laid out as a card in `NativeAdCard.tsx`.                                     |
| Banners                   | An adaptive banner and a `mediumRectangle`.                                                    |

## Your own AdMob IDs

Copy `example/.env.example` to `example/.env` and replace the values. The defaults are Google's sample IDs.

| Variables                                                            | Used for                                                      |
| -------------------------------------------------------------------- | ------------------------------------------------------------- |
| `NITRO_PUBLIC_ADMOB_IOS_APP_ID`, `NITRO_PUBLIC_ADMOB_ANDROID_APP_ID` | The native app IDs in `Info.plist` and `AndroidManifest.xml`. |
| `NITRO_PUBLIC_ADMOB_IOS_*_ID`, `NITRO_PUBLIC_ADMOB_ANDROID_*_ID`     | Ad unit IDs per format, inlined into the JS bundle.           |

NitroUI loads `NITRO_PUBLIC_*` keys from `.env`, `.env.local` and `.env.<mode>` files into the JS bundle, the iOS build settings and the Android manifest placeholders; see [environment variables](https://www.npmjs.com/package/nitro-ui-cli). Values come only from these files, not from the shell. The app reads ad unit IDs with [`adUnitId(format)`](../api/admob.md#adunitid): a format without one uses `Admob.testAdUnitId` in Debug builds and throws in Release builds. A missing app ID falls back to Google's sample app ID.

## Harness tests

[`example/__tests__`](https://github.com/nhonn/nitro-ui-admob/tree/master/example/__tests__) holds [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests that run inside the app against the native module: sample ad unit IDs, SDK start, fixed and adaptive banner sizes, and registering, rebinding and releasing a native ad.

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```
