# nitro-ui-admob

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps: banner, native, interstitial, rewarded, rewarded interstitial and app open ads. Uses the Google Mobile Ads SDK 13 on iOS (Swift Package Manager) and the GMA Next-Gen SDK on Android.

## Install

```sh
bun add nitro-ui-admob
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources and Gradle dependencies into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly, the version NitroUI 0.7.0 pins. It needs NitroUI 0.7.0 or later, which also inlines the `.env` values `adUnitId` reads. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so use a NitroUI release that pins this version. Upgrading from 0.1.0: remove the `nitro-core` and `nitrogen` `overrides` it required.

## Setup

The SDK reads your AdMob app ID from the native app config; JavaScript never passes it.

iOS, `Info.plist`: add `GADApplicationIdentifier` and Google's [`SKAdNetworkItems`](https://developers.google.com/admob/ios/quick-start#update_your_infoplist).

```xml
<key>GADApplicationIdentifier</key>
<string>ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy</string>
```

Android, `AndroidManifest.xml`, inside `<application>`:

```xml
<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy" />
```

Both can come from `.env`: NitroUI adds `NITRO_PUBLIC_*` keys to the build settings and manifest placeholders, so write `$(NITRO_PUBLIC_ADMOB_IOS_APP_ID)` and `${NITRO_PUBLIC_ADMOB_ANDROID_APP_ID}` instead of the ID.

Ad unit IDs can live in `.env` as `NITRO_PUBLIC_ADMOB_<IOS|ANDROID>_<FORMAT>_ID` (`BANNER`, `INTERSTITIAL`, `REWARDED`, `REWARDED_INTERSTITIAL`, `APP_OPEN`, `NATIVE`); read them with `adUnitId('banner')`.

On Android this package adds `androidx.lifecycle:lifecycle-process` (for app open ads) and, because the Next-Gen SDK depends on Cronet `500.1.0`, replaces NitroUI's `org.chromium.net:cronet-embedded` with it.

Consent (UMP) and the App Tracking Transparency prompt come from a separate package. Gather consent first, then pass the outcome to `Admob.setRequestConfiguration` and load ads.

## Usage

```tsx
import {
  AdPreloader,
  Admob,
  BannerAd,
  InterstitialAd,
  RewardedAd,
  startAppOpenAds,
} from 'nitro-ui-admob'

// Once, before loading ads (for example after consent):
Admob.setRequestConfiguration({ maxAdContentRating: 'teen', personalization: 'disabled' })

// Keep an interstitial ready and show it at a natural break.
const interstitials = new AdPreloader(() => InterstitialAd.load(Admob.testAdUnitId('interstitial')))
interstitials.start()
interstitials.take()?.show()

// Rewarded, with revenue reporting and server-side verification.
const rewarded = await RewardedAd.load(Admob.testAdUnitId('rewarded'), { keywords: ['games'] })
rewarded.setServerSideVerificationOptions({ userId: 'user-42' })
rewarded.onUserEarnedReward = (reward) => console.log(reward.amount, reward.type)
rewarded.onAdPaid = (value) => console.log(value.valueMicros, value.currencyCode)
rewarded.show()

// App open ads on each return from the background, at most every 30 minutes.
const stopAppOpenAds = startAppOpenAds({
  adUnitId: Admob.testAdUnitId('appOpen'),
  minimumInterval: 30 * 60 * 1000,
})

function Footer() {
  return (
    <BannerAd
      adUnitId={Admob.testAdUnitId('banner')}
      onAdFailedToLoad={(error) => console.warn(error.message)}
    />
  )
}
```

### Native ads

Lay out the ad's assets with your own views. The SDK records impressions and handles taps on the registered assets.

```tsx
import { NativeAd, NativeAdView, NativeAsset, NativeMediaView } from 'nitro-ui-admob'
import { Text } from 'nitro-ui-renderer'

const nativeAd = await NativeAd.load(Admob.testAdUnitId('native'))

function NativeAdCard({ nativeAd }: { nativeAd: NativeAd }) {
  return (
    <NativeAdView nativeAd={nativeAd}>
      <Text>Ad</Text>
      <NativeAsset asset="headline">
        <Text>{nativeAd.headline ?? ''}</Text>
      </NativeAsset>
      <NativeMediaView layout={{ aspectRatio: nativeAd.mediaAspectRatio || 16 / 9 }} />
      {nativeAd.callToAction !== undefined && (
        <NativeAsset asset="callToAction">
          <Text>{nativeAd.callToAction}</Text>
        </NativeAsset>
      )}
    </NativeAdView>
  )
}

// Once no view shows the ad:
nativeAd.destroy()
```

## API

| API                                                                                                 | Description                                                                                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Admob.setRequestConfiguration(configuration)`                                                      | Replaces the settings of every later request: `testDeviceIds`, `maxAdContentRating` (`general`, `parentalGuidance`, `teen`, `matureAudience`), `ageRestrictedTreatment` (`unspecified`, `child`, `teen`), `personalization` (`default`, `enabled`, `disabled` for non-personalized ads). Works before and after `initialize`.   |
| `Admob.initialize()`                                                                                | Starts the SDK once; later calls return the first result. Optional: loading an ad starts it too. Rejects without an app ID.                                                                                                                                                                                                     |
| `Admob.testAdUnitId(format)`                                                                        | Google's sample ad unit for `banner`, `interstitial`, `rewarded`, `rewardedInterstitial`, `appOpen` or `native` on the current platform.                                                                                                                                                                                        |
| `adUnitId(format)`                                                                                  | The ad unit for `format` from `NITRO_PUBLIC_ADMOB_<IOS\|ANDROID>_<FORMAT>_ID` in `.env`. Without it: `testAdUnitId(format)` in development, a throw in production.                                                                                                                                                              |
| `Admob.isShowingFullScreenAd`, `Admob.addOnAppForegroundListener(listener)`                         | Whether a full-screen ad is on screen; a listener for each return from the background.                                                                                                                                                                                                                                          |
| `InterstitialAd`, `RewardedAd`, `RewardedInterstitialAd`, `AppOpenAd` `.load(id, options?)`         | Loads a full-screen ad. `options`: `keywords`, `contentUrl`, `neighboringContentUrls`. Rejects with `"<code>: <message>"`.                                                                                                                                                                                                      |
| `ad.expiresAt`, `ad.show()`                                                                         | Ads expire one hour after loading (app open ads: four hours). `show()` presents the ad once; it throws when called again or after `expiresAt`.                                                                                                                                                                                  |
| `ad.onAdShown`, `onAdDismissed`, `onAdFailedToShow`, `onAdImpression`, `onAdClicked`, `onAdPaid`    | Full-screen events; `onAdPaid` reports `{ valueMicros, currencyCode, precision }`. Callbacks are cleared after dismissal or a failure to show.                                                                                                                                                                                  |
| `ad.reward`, `ad.onUserEarnedReward`, `ad.setServerSideVerificationOptions({ userId, customData })` | Rewarded formats only. Set verification options before `show()`.                                                                                                                                                                                                                                                                |
| `new AdPreloader(load, onLoadError?)`                                                               | Keeps one full-screen ad ready: `start()`, `take()`, `isReady`, `stop()`. Replaces expired ads and retries failed loads after 5 s, doubling up to 5 min.                                                                                                                                                                        |
| `startAppOpenAds({ adUnitId, requestOptions?, minimumInterval?, onWillShow?, onLoadError? })`       | Shows a preloaded app open ad on each return from the background, never on a cold start or over another full-screen ad. Returns a stop function.                                                                                                                                                                                |
| `<BannerAd adUnitId size? requestOptions? … />`                                                     | A banner. `size` is `anchoredAdaptive` (default: full laid-out width, SDK height) or `banner`, `largeBanner`, `mediumRectangle`, `fullBanner`, `leaderboard`. Events: `onAdLoaded`, `onAdFailedToLoad`, `onAdImpression`, `onAdClicked`, `onAdPaid`, `onAdOpened`, `onAdClosed`, `onSizeChange`.                                |
| `NativeAd.load(id, options?)`                                                                       | Loads a native ad. Assets: `headline`, `body`, `callToAction`, `advertiser`, `store`, `price`, `starRating`, `icon`, `mediaAspectRatio`, `hasVideoContent`. Events: `onAdImpression`, `onAdClicked`, `onAdPaid`, `onAdOpened`, `onAdClosed`. `expiresAt` is one hour after loading. Call `destroy()` once no view shows the ad. |
| `<NativeAdView nativeAd>`, `<NativeAsset asset>`, `<NativeMediaView>`                               | Lay out a native ad: the container, a view per displayed asset, and the main image or video. Do not attach gesture recognizers to assets.                                                                                                                                                                                       |

`AdmobError.code` is the numeric error code on iOS, the SDK `ErrorCode` name on Android, or `initialization-failed`.

## License

MIT
