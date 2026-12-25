# nitro-ui-admob: Google AdMob ads for NitroUI (iOS and Android)

[![CI](https://github.com/nhonn/nitro-ui-admob/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-ui-admob/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-ui-admob)](https://www.npmjs.com/package/nitro-ui-admob)
[![license](https://img.shields.io/npm/l/nitro-ui-admob)](LICENSE)
[![docs](https://img.shields.io/badge/docs-nitro--ui--admob.otterspark.xyz-blue)](https://nitro-ui-admob.otterspark.xyz)

**nitro-ui-admob** is a Google Mobile Ads (AdMob) SDK integration for [NitroUI](https://nitro-ui.com) apps. It shows **banner, native, interstitial, rewarded, rewarded interstitial and app open ads** on iOS and Android from a typed TypeScript and React API, with native Swift and Kotlin code built on Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.137`).

```sh
bun add nitro-ui-admob
```

## Features

- **Every AdMob format**: banner (`<BannerAd>`, adaptive and fixed sizes), native (`<NativeAdView>`), interstitial, rewarded, rewarded interstitial and app open ads.
- **Current Google SDKs**: Google Mobile Ads SDK 13 on iOS through Swift Package Manager; GMA Next-Gen SDK (`ads-mobile-sdk`) on Android.
- **Preloading**: `AdPreloader` keeps a full-screen ad ready, replaces expired ads and retries failed loads with backoff.
- **App open ads**: `startAppOpenAds` shows an ad on each return from the background, with a minimum interval.
- **Revenue and rewards**: `onAdPaid` paid-event reporting on every format, and server-side verification (SSV) for rewarded ads.
- **Privacy settings**: test devices, max ad content rating, child-directed treatment and non-personalized ads through `Admob.setRequestConfiguration`.
- **Typed errors**: `AdmobError` with platform error codes.

## Quick example

```tsx
import { Admob, BannerAd, RewardedAd } from 'nitro-ui-admob'

Admob.setRequestConfiguration({ maxAdContentRating: 'teen' })

function Footer() {
  return <BannerAd adUnitId={Admob.testAdUnitId('banner')} />
}

const rewarded = await RewardedAd.load(Admob.testAdUnitId('rewarded'))
rewarded.onUserEarnedReward = (reward) => console.log(reward.amount, reward.type)
rewarded.show()
```

Add your AdMob app ID to `Info.plist` (`GADApplicationIdentifier`) and `AndroidManifest.xml` before loading ads: see [native setup](https://nitro-ui-admob.otterspark.xyz/docs/getting-started/native-setup).

## Documentation

- [Installation](https://nitro-ui-admob.otterspark.xyz/docs/getting-started/installation) and [quick start](https://nitro-ui-admob.otterspark.xyz/docs/getting-started/quick-start)
- Guides: [banner](https://nitro-ui-admob.otterspark.xyz/docs/guides/banner-ads), [native](https://nitro-ui-admob.otterspark.xyz/docs/guides/native-ads), [interstitial](https://nitro-ui-admob.otterspark.xyz/docs/guides/full-screen-ads), [rewarded](https://nitro-ui-admob.otterspark.xyz/docs/guides/rewarded-ads), [app open](https://nitro-ui-admob.otterspark.xyz/docs/guides/app-open-ads), [revenue](https://nitro-ui-admob.otterspark.xyz/docs/guides/revenue)
- [API reference](https://nitro-ui-admob.otterspark.xyz/docs/api/admob) and the [package README](packages/nitro-ui-admob/README.md)
- For AI assistants: [llms.txt](https://nitro-ui-admob.otterspark.xyz/llms.txt)

## Requirements

| Requirement                          | Version                                                   |
| ------------------------------------ | --------------------------------------------------------- |
| `nitro-ui-core`, `nitro-ui-renderer` | 0.7.0 or later                                            |
| `react`                              | 19 or later                                               |
| iOS                                  | 16 or later, Google Mobile Ads SDK 13.13.0 or later (SPM) |
| Android                              | GMA Next-Gen SDK (`ads-mobile-sdk`) 1.7.0                 |

## FAQ

**Does it work with React Native?** No. It targets NitroUI apps and needs `nitro-ui-renderer`. For React Native, use a React Native AdMob library.

**Does it handle GDPR consent (UMP) or App Tracking Transparency?** No. Gather consent with a separate package, then pass the outcome to `Admob.setRequestConfiguration` and load ads.

**How do I test without real ads?** Use `Admob.testAdUnitId(format)`, which returns Google's sample ad unit for each format on the current platform.

**Which platforms does it support?** iOS 16 and later, and Android, from one TypeScript API. Platform differences are listed in the [platform differences guide](https://nitro-ui-admob.otterspark.xyz/docs/guides/platform-differences).

## Repository layout

| Path                                                 | Contents                                                                                                                                                                                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-ui-admob`](packages/nitro-ui-admob) | The published package: ad specs, `BannerAd` and native ad components, Swift and Kotlin implementations, Swift package and Gradle dependencies. See its [README](packages/nitro-ui-admob/README.md).                                                    |
| [`example`](example)                                 | A NitroUI app that shows each ad format with Google's test ad units, and the native harness tests.                                                                                                                                                     |
| [`website`](website)                                 | The [documentation site](https://nitro-ui-admob.otterspark.xyz) (Docusaurus), built and deployed separately from the workspace. See [CONTRIBUTING.md](CONTRIBUTING.md).                                                                                |
| [`.agents/skills`](.agents/skills)                   | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test         # TypeScript unit tests
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the native tests and pull request checklist, and the [changelog](packages/nitro-ui-admob/CHANGELOG.md) for releases.

`nitro-core` and `nitrogen` are pinned to the nightly that the NitroUI release in the example pins. Bump them together with NitroUI.

## Run the example

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```

Restore the skills on a fresh clone with `bunx skills install`.

Part of [OtterSpark OSS](https://oss.otterspark.xyz/).

## License

[MIT](LICENSE)
