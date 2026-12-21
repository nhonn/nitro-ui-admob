---
title: Installation
description: Add nitro-ui-admob to a NitroUI app and check its nitro-core version.
---

# Installation

```sh
bun add nitro-ui-admob
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build, and links its Kotlin sources and Gradle dependencies into the Android runtime library. Run `bun run nitro-ui prepare` again after upgrading the package.

## Peer dependencies

| Package             | Range     |
| ------------------- | --------- |
| `nitro-ui-core`     | `>=0.7.0` |
| `nitro-ui-renderer` | `>=0.7.0` |
| `react`             | `>=19`    |

## `nitro-core` version

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly, the version NitroUI 0.7.0 pins. It needs NitroUI 0.7.0 or later. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so use a NitroUI release that pins this version.

## Upgrade from 0.1.0

0.1.0 pinned a newer `nitro-core` than NitroUI and needed `overrides` in the app's `package.json`. Since 0.2.0 they are not needed:

1. Remove `nitro-core` and `nitrogen` from `overrides`.
2. Run `bun add nitro-ui-admob@latest`.
3. Run `bun run nitro-ui prepare`, then rebuild the app.

## Native dependencies

You do not add the ads SDKs yourself; the package declares them.

| Platform | Added by the package                                                                                                                    |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| iOS      | `GoogleMobileAds` from `swift-package-manager-google-mobile-ads`, 13.13.0 or later. Minimum iOS 16.                                     |
| Android  | `com.google.android.libraries.ads.mobile.sdk:ads-mobile-sdk:1.7.0` and `androidx.lifecycle:lifecycle-process:2.8.7` (for app open ads). |

On Android the Next-Gen SDK depends on Cronet `500.1.0`, so the package excludes NitroUI's `org.chromium.net:cronet-embedded`, whose classes would otherwise be duplicated.

Next: [native setup](./native-setup.md).
