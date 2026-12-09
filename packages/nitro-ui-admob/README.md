# nitro-ui-admob

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps: banner, interstitial, rewarded, rewarded interstitial and app open ads. Uses the Google Mobile Ads SDK 13 on iOS (Swift Package Manager) and the GMA Next-Gen SDK on Android.

## Install

```sh
bun add nitro-ui-admob
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources and Gradle dependencies into the Android runtime library.

The package depends on `nitro-core` `1.0.0-alpha.nightly.138.g43e09c161101` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, so an app whose NitroUI release pins another nightly (NitroUI 0.3.0 through 0.5.0 pin `.137`) must override both packages in its `package.json`:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.138.g43e09c161101",
  "nitrogen": "1.0.0-alpha.nightly.138.g43e09c161101"
}
```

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

## API

| API                                                                                                 | Description                                                                                                                                                                                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Admob.setRequestConfiguration(configuration)`                                                      | Replaces the settings of every later request: `testDeviceIds`, `maxAdContentRating` (`general`, `parentalGuidance`, `teen`, `matureAudience`), `ageRestrictedTreatment` (`unspecified`, `child`, `teen`), `personalization` (`default`, `enabled`, `disabled` for non-personalized ads). Works before and after `initialize`. |
| `Admob.initialize()`                                                                                | Starts the SDK once; later calls return the first result. Optional: loading an ad starts it too. Rejects without an app ID.                                                                                                                                                                                                   |
| `Admob.testAdUnitId(format)`                                                                        | Google's sample ad unit for `banner`, `interstitial`, `rewarded`, `rewardedInterstitial` or `appOpen` on the current platform.                                                                                                                                                                                                |
| `Admob.isShowingFullScreenAd`, `Admob.addOnAppForegroundListener(listener)`                         | Whether a full-screen ad is on screen; a listener for each return from the background.                                                                                                                                                                                                                                        |
| `InterstitialAd`, `RewardedAd`, `RewardedInterstitialAd`, `AppOpenAd` `.load(id, options?)`         | Loads a full-screen ad. `options`: `keywords`, `contentUrl`, `neighboringContentUrls`. Rejects with `"<code>: <message>"`.                                                                                                                                                                                                    |
| `ad.expiresAt`, `ad.show()`                                                                         | Ads expire one hour after loading (app open ads: four hours). `show()` presents the ad once; it throws when called again or after `expiresAt`.                                                                                                                                                                                |
| `ad.onAdShown`, `onAdDismissed`, `onAdFailedToShow`, `onAdImpression`, `onAdClicked`, `onAdPaid`    | Full-screen events; `onAdPaid` reports `{ valueMicros, currencyCode, precision }`. Callbacks are cleared after dismissal or a failure to show.                                                                                                                                                                                |
| `ad.reward`, `ad.onUserEarnedReward`, `ad.setServerSideVerificationOptions({ userId, customData })` | Rewarded formats only. Set verification options before `show()`.                                                                                                                                                                                                                                                              |
| `new AdPreloader(load, onLoadError?)`                                                               | Keeps one full-screen ad ready: `start()`, `take()`, `isReady`, `stop()`. Replaces expired ads and retries failed loads after 5 s, doubling up to 5 min.                                                                                                                                                                      |
| `startAppOpenAds({ adUnitId, requestOptions?, minimumInterval?, onWillShow?, onLoadError? })`       | Shows a preloaded app open ad on each return from the background, never on a cold start or over another full-screen ad. Returns a stop function.                                                                                                                                                                              |
| `<BannerAd adUnitId size? requestOptions? … />`                                                     | A banner. `size` is `anchoredAdaptive` (default: full laid-out width, SDK height) or `banner`, `largeBanner`, `mediumRectangle`, `fullBanner`, `leaderboard`. Events: `onAdLoaded`, `onAdFailedToLoad`, `onAdImpression`, `onAdClicked`, `onAdPaid`, `onAdOpened`, `onAdClosed`, `onSizeChange`.                              |

`AdmobError.code` is the numeric error code on iOS, the SDK `ErrorCode` name on Android, or `initialization-failed`.

## License

MIT
