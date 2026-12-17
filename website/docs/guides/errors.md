---
title: Errors and troubleshooting
description: How load, show and banner errors are reported, and what to check.
---

# Errors and troubleshooting

## Where errors appear

| Source                        | How it fails                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| `Admob.initialize()`          | Rejects, for example when the app ID is missing.                                          |
| `XxxAd.load()`                | Rejects with the message `"<code>: <message>"` from the SDK, or the initialization error. |
| `ad.show()`                   | Throws synchronously when the ad was already shown or has expired.                        |
| `ad.onAdFailedToShow`         | Called with an [`AdmobError`](../api/errors.md) when presenting fails.                    |
| `<NativeAdView>`              | Throws while rendering when its `nativeAd` was destroyed.                                 |
| `<BannerAd onAdFailedToLoad>` | Called with an [`AdmobError`](../api/errors.md) for each failed request.                  |
| `AdPreloader` `onLoadError`   | Called with each rejection of its `load` function, before the retry.                      |

## `AdmobError.code`

| Platform | `code`                                                          |
| -------- | --------------------------------------------------------------- |
| iOS      | The numeric `GADErrorCode`, as a string.                        |
| Android  | The SDK `ErrorCode` name.                                       |
| Both     | `initialization-failed` when the SDK could not start (banners). |

Because the codes differ per platform, branch on `code` per platform or log it rather than matching a single value.

## Handling load failures

```ts
try {
  const ad = await InterstitialAd.load(adUnitId)
  ad.show()
} catch (error) {
  console.warn(error instanceof Error ? error.message : String(error))
}
```

No fill is normal, especially for new ad units. Prefer [`AdPreloader`](./preloading.md), which retries with backoff (5 seconds doubling up to 5 minutes), over retrying in a loop.

## Troubleshooting

| Symptom                                                                   | Check                                                                                                           |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `initialize()` rejects with "Add GADApplicationIdentifier…"               | The iOS app ID in `Info.plist`; see [native setup](../getting-started/native-setup.md).                         |
| `initialize()` rejects with "Add &lt;meta-data …"                         | The Android app ID in `AndroidManifest.xml`, inside `<application>`.                                            |
| `show()` throws "This ad was already shown."                              | Each ad shows once. Load a new one or use `AdPreloader`.                                                        |
| `show()` throws "This ad expired."                                        | The ad passed `expiresAt` (1 hour, app open 4 hours). Load a new one.                                           |
| "This ad was destroyed. Load a new ad."                                   | A `<NativeAdView>` got a native ad after `destroy()`. Destroy ads only once no view shows them.                 |
| "NativeAsset and NativeMediaView must be rendered inside a NativeAdView." | Move the component inside the `<NativeAdView>` of its ad.                                                       |
| An adaptive banner never loads                                            | It needs a laid-out width greater than 0. Stretch it or give it a width.                                        |
| No app open ad after returning to the app                                 | None is ready yet, another full-screen ad is showing, `minimumInterval` has not passed, or it was a cold start. |
| `nitro-ui prepare` complains about `nitro-core`                           | Use a NitroUI release that pins the [same `nitro-core`](../getting-started/installation.md#nitro-core-version). |
| Real ads on your own device during development                            | Use `Admob.testAdUnitId` or add the device to [`testDeviceIds`](./request-configuration.md#test-devices).       |
