---
title: Native setup
description: Add your AdMob app ID to Info.plist and AndroidManifest.xml.
---

# Native setup

The SDK reads your AdMob app ID from the native app config; JavaScript never passes it. Use the app ID (with `~`), not an ad unit ID (with `/`).

## iOS

In `Info.plist`, add `GADApplicationIdentifier` and Google's [`SKAdNetworkItems`](https://developers.google.com/admob/ios/quick-start#update_your_infoplist):

```xml
<key>GADApplicationIdentifier</key>
<string>ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy</string>
```

## Android

In `AndroidManifest.xml`, inside `<application>`:

```xml
<meta-data
  android:name="com.google.android.gms.ads.APPLICATION_ID"
  android:value="ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy" />
```

## When the app ID is missing

[`Admob.initialize()`](../api/admob.md#initialize) rejects, and so does every `load()`, because loading starts the SDK. The messages name the missing key:

| Platform | Message                                                                                                                                                       |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| iOS      | `Add GADApplicationIdentifier (your AdMob app ID) to Info.plist.`                                                                                             |
| Android  | `Add <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-…"/> to the <application> element of AndroidManifest.xml.` |

A failed start is not cached: the next call tries again. Banners report the failure through `onAdFailedToLoad` with the code `initialization-failed`.

## Test with Google's sample IDs

Google publishes sample app IDs that always serve test ads. The [example app](../resources/example-app.md) uses them by default:

| Platform | Sample app ID                            |
| -------- | ---------------------------------------- |
| iOS      | `ca-app-pub-3940256099942544~1458002511` |
| Android  | `ca-app-pub-3940256099942544~3347511713` |

For ad units, use [`Admob.testAdUnitId(format)`](../api/admob.md#testadunitid) during development.

## Consent

Consent (UMP) and the App Tracking Transparency prompt come from a separate package. Gather consent first, then pass the outcome to [`Admob.setRequestConfiguration`](../guides/request-configuration.md) and load ads.

Next: [quick start](./quick-start.md).
