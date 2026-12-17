---
title: NativeAd
description: A loaded native ad and its assets.
---

# NativeAd

```ts
import { NativeAd } from 'nitro-ui-admob'
```

An ad whose assets you lay out yourself inside a [`NativeAdView`](./native-ad-view.md). Guide: [native ads](../guides/native-ads.md).

| Member                              | Description                                                              |
| ----------------------------------- | ------------------------------------------------------------------------ |
| [`load(adUnitId, options?)`](#load) | Loads an ad.                                                             |
| [`expiresAt`](#expiresat)           | When the ad expires.                                                     |
| [Assets](#assets)                   | `headline`, `body`, `callToAction`, `icon` and more.                     |
| [Callbacks](#callbacks)             | `onAdImpression`, `onAdClicked`, `onAdPaid`, `onAdOpened`, `onAdClosed`. |
| [`destroy()`](#destroy)             | Releases the ad.                                                         |

## load

```ts
static load(adUnitId: string, options?: AdmobRequestOptions): Promise<NativeAd>
```

Loads an ad, starting the SDK if needed. `options` is an [`AdmobRequestOptions`](./types.md#admobrequestoptions). Rejects with `"<code>: <message>"` from the SDK.

The class has no public constructor; `load` is the only way to get an instance.

## expiresAt

```ts
readonly expiresAt: number
```

When the ad expires, in milliseconds since the Unix epoch: one hour after loading. Nothing enforces it; check it before showing an ad you kept.

## Assets

All are read-only. Optional assets are `undefined` when the advertiser did not provide them.

| Property           | Type                  | Description                                                               |
| ------------------ | --------------------- | ------------------------------------------------------------------------- |
| `headline`         | `string \| undefined` | The primary heading.                                                      |
| `body`             | `string \| undefined` | The body text.                                                            |
| `callToAction`     | `string \| undefined` | The label of the button that opens the advertiser's page, e.g. `Install`. |
| `advertiser`       | `string \| undefined` | The advertiser's name.                                                    |
| `store`            | `string \| undefined` | The app store the advertised app is in, e.g. `Google Play`.               |
| `price`            | `string \| undefined` | The price of the advertised app, e.g. `Free`.                             |
| `starRating`       | `number \| undefined` | The app store rating, from 0 to 5.                                        |
| `icon`             | `Image \| undefined`  | The advertiser's icon, for the `image` prop of a NitroUI `Image`.         |
| `mediaAspectRatio` | `number`              | Width divided by height of the main image or video; 0 when unknown.       |
| `hasVideoContent`  | `boolean`             | Whether the media is a video.                                             |

## Callbacks

| Callback         | Type                            | Called when                                   |
| ---------------- | ------------------------------- | --------------------------------------------- |
| `onAdImpression` | `() => void`                    | The SDK recorded an impression.               |
| `onAdClicked`    | `() => void`                    | The SDK recorded a click.                     |
| `onAdPaid`       | `(value: AdmobAdValue) => void` | With the estimated revenue of the impression. |
| `onAdOpened`     | `() => void`                    | A click opened an overlay over the app.       |
| `onAdClosed`     | `() => void`                    | That overlay was dismissed.                   |

All are optional properties, cleared by [`destroy`](#destroy). Type: [`AdmobAdValue`](./types.md#admobadvalue).

## destroy

```ts
destroy(): void
```

Releases the ad and drops its callbacks. Call it once no `NativeAdView` shows the ad. Calling it again does nothing. Rendering a destroyed ad throws "This ad was destroyed. Load a new ad."
