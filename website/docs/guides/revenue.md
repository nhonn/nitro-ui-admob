---
title: Revenue
description: Report impression-level ad revenue with onAdPaid.
---

# Revenue

Every format reports the estimated revenue of each impression through `onAdPaid`, with an [`AdmobAdValue`](../api/types.md#admobadvalue):

| Field          | Description                                                          |
| -------------- | -------------------------------------------------------------------- |
| `valueMicros`  | The value in millionths of `currencyCode`. `1_500_000` is 1.5 units. |
| `currencyCode` | The ISO 4217 currency code, such as `USD`.                           |
| `precision`    | `unknown`, `estimated`, `publisherProvided` or `precise`.            |

## Full-screen ads

```ts
const ad = await RewardedAd.load(adUnitId)
ad.onAdPaid = (value) =>
  analytics.logAdRevenue({
    value: value.valueMicros / 1_000_000,
    currency: value.currencyCode,
    precision: value.precision,
  })
ad.show()
```

With [`AdPreloader`](./preloading.md), set `onAdPaid` on the ad `take()` returns. With [`startAppOpenAds`](./app-open-ads.md), set it in `onWillShow`.

## Banners

```tsx
<BannerAd adUnitId={adUnitId} onAdPaid={(value) => logRevenue(value)} />
```

## Native ads

```ts
const nativeAd = await NativeAd.load(adUnitId)
nativeAd.onAdPaid = (value) => logRevenue(value)
```

`analytics.logAdRevenue` and `logRevenue` stand for your analytics SDK.
