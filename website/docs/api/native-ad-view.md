---
title: NativeAdView
description: The components that lay out a native ad.
---

# NativeAdView

```ts
import { NativeAdView, NativeAsset, NativeMediaView } from 'nitro-ui-admob'
```

```ts
function NativeAdView(props: NativeAdViewProps): ReactElement
```

Lays out a [`NativeAd`](./native-ad.md) and registers it with the SDK, which then records impressions and handles taps. Guide: [native ads](../guides/native-ads.md).

`NativeAdViewProps` extends NitroUI's `SharedViewProps`, so `layout`, `style`, `children` and the other shared view props apply.

| Prop       | Type                         | Description                                                               |
| ---------- | ---------------------------- | ------------------------------------------------------------------------- |
| `nativeAd` | [`NativeAd`](./native-ad.md) | Required. The loaded ad its children display. Throws if it was destroyed. |

Changing `nativeAd` registers the new ad with the same views. Unmounting detaches the ad without destroying it.

## NativeAsset

```ts
function NativeAsset(props: NativeAssetProps): ReactElement
```

A view that displays one asset of the enclosing ad, for example around a `Text` with the headline. The SDK handles taps on it, so do not attach gesture recognizers. `NativeAssetProps` extends NitroUI's `ViewProps`. Throws outside a `NativeAdView`.

| Prop    | Type                                        | Description                             |
| ------- | ------------------------------------------- | --------------------------------------- |
| `asset` | [`NativeAdAsset`](./types.md#nativeadasset) | Required. The asset this view displays. |

It does not render the asset's value; read that from the [`NativeAd`](./native-ad.md#assets). Use one view per asset.

## NativeMediaView

```ts
function NativeMediaView(props: NativeMediaViewProps): ReactElement
```

Shows the main image or video of the enclosing ad. Give it an explicit size through `layout`, for example `aspectRatio`; AdMob requires at least 120 × 120 for video. `NativeMediaViewProps` extends NitroUI's `SharedViewProps` without `children`. Throws outside a `NativeAdView`.

| Prop  | Type                     | Description                                                            |
| ----- | ------------------------ | ---------------------------------------------------------------------- |
| `ref` | `Ref<NativeAdMediaView>` | Receives the native view. Keep it stable: a new ref rebinds the media. |

## NativeAdMediaView

```ts
import type { NativeAdMediaView } from 'nitro-ui-admob'
```

The native view behind `NativeMediaView`, exported as a type.

| Member            | Description                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `hasMediaContent` | Whether the view shows an ad's image or video. `false` before the ad is registered and after the view is replaced or unmounted. |
