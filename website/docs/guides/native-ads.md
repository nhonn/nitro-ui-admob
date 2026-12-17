---
title: Native ads
description: Lay out a native ad's headline, media and call to action with your own NitroUI views.
---

# Native ads

A native ad gives you its assets (headline, icon, body, media, call to action) and you lay them out to match your app. Load one with [`NativeAd.load`](../api/native-ad.md#load), then render it with three components:

| Component                                                       | Role                                                          |
| --------------------------------------------------------------- | ------------------------------------------------------------- |
| [`<NativeAdView>`](../api/native-ad-view.md)                    | Wraps the whole ad and registers it with the SDK.             |
| [`<NativeAsset>`](../api/native-ad-view.md#nativeasset)         | Marks the view that displays one asset, such as the headline. |
| [`<NativeMediaView>`](../api/native-ad-view.md#nativemediaview) | Shows the main image or video.                                |

## Load an ad

Load the ad in an effect and destroy it on unmount:

```tsx
import { useEffect, useState } from 'react'
import { Admob, NativeAd } from 'nitro-ui-admob'

function useNativeAd(adUnitId: string) {
  const [nativeAd, setNativeAd] = useState<NativeAd>()
  useEffect(() => {
    let active = true
    let loaded: NativeAd | undefined
    NativeAd.load(adUnitId).then(
      (ad) => {
        if (!active) {
          ad.destroy()
          return
        }
        loaded = ad
        setNativeAd(ad)
      },
      (error: unknown) => console.warn('Native ad failed to load', error),
    )
    return () => {
      active = false
      setNativeAd(undefined)
      loaded?.destroy()
    }
  }, [adUnitId])
  return nativeAd
}

function Feed() {
  const nativeAd = useNativeAd(Admob.testAdUnitId('native'))
  return nativeAd === undefined ? null : <NativeAdCard nativeAd={nativeAd} />
}
```

## Lay it out

```tsx
import { NativeAdView, NativeAsset, NativeMediaView, type NativeAd } from 'nitro-ui-admob'
import { Image, Text, View } from 'nitro-ui-renderer'

function NativeAdCard({ nativeAd }: { nativeAd: NativeAd }) {
  return (
    <NativeAdView nativeAd={nativeAd} layout={{ padding: 12 }}>
      <View layout={{ flexDirection: 'row', alignItems: 'center' }}>
        {nativeAd.icon !== undefined && (
          <NativeAsset asset="icon" layout={{ marginRight: 8 }}>
            <Image image={nativeAd.icon} layout={{ width: 40, height: 40 }} />
          </NativeAsset>
        )}
        <NativeAsset asset="headline" layout={{ flex: 1 }}>
          <Text fontWeight="semibold">{nativeAd.headline ?? ''}</Text>
        </NativeAsset>
        <Text fontSize={12}>Ad</Text>
      </View>
      <NativeMediaView
        layout={{
          marginTop: 8,
          aspectRatio: nativeAd.mediaAspectRatio > 0 ? nativeAd.mediaAspectRatio : 16 / 9,
        }}
      />
      {nativeAd.callToAction !== undefined && (
        <NativeAsset asset="callToAction" layout={{ marginTop: 12, padding: 12 }}>
          <Text>{nativeAd.callToAction}</Text>
        </NativeAsset>
      )}
    </NativeAdView>
  )
}
```

The example app has a styled version in [`NativeAdCard.tsx`](https://github.com/nhonn/nitro-ui-admob/blob/master/example/src/NativeAdCard.tsx).

### Rules

- **Render only the assets the ad has.** Every asset except the media can be `undefined`.
- **Let the SDK handle taps.** Do not attach gesture recognizers to a `NativeAsset`; the SDK opens the advertiser's page and records the click.
- **Give the media a size.** Set `aspectRatio` or a width and height in `layout`. `mediaAspectRatio` is 0 when unknown, so have a fallback. AdMob requires at least 120 × 120 for video.
- **Label it as an ad.** AdMob policy requires an attribution such as "Ad", which you render yourself. The SDK adds the AdChoices overlay.

## Events

Assign callbacks on the ad, before rendering it so that none is missed:

```ts
const ad = await NativeAd.load(adUnitId)
ad.onAdImpression = () => console.log('impression')
ad.onAdPaid = (value) => console.log(value.valueMicros, value.currencyCode)
```

All of them are listed in the [API reference](../api/native-ad.md#callbacks).

## Expiry and cleanup

A native ad should be shown within one hour of loading; `expiresAt` holds the deadline. Unlike `show()` on full-screen ads, `<NativeAdView>` does not check it, so compare it with `Date.now()` before showing an ad you kept around.

Call [`destroy()`](../api/native-ad.md#destroy) once no view shows the ad. Unmounting `<NativeAdView>` only detaches the ad, so you can show the same ad again elsewhere. Rendering a destroyed ad throws.

[`AdPreloader`](./preloading.md) is meant for full-screen ads: it drops expired ads without calling `destroy()`. Load native ads directly instead.
