# Changelog

All notable changes to `nitro-ui-admob` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

## [0.3.0] - 2026-12-21

### Added

- `adUnitId(format)`: reads the ad unit ID from `NITRO_PUBLIC_ADMOB_<IOS|ANDROID>_<FORMAT>_ID` in the app's `.env` files. Without one it returns `Admob.testAdUnitId(format)` in development and throws in production.
- `"sideEffects": false`, so bundlers can tree-shake unused exports.

### Changed

- Requires NitroUI 0.7.0 or later: the `nitro-ui-renderer` peer dependency is now `>=0.7.0` (was `>=0.3.0`), and `nitro-ui-core` `>=0.7.0` is a new peer dependency.

## [0.2.1] - 2026-12-18

### Changed

- Releases are published from GitHub Actions with npm provenance, and mirrored to GitHub Packages as `@nhonn/nitro-ui-admob`. No code changes.

## [0.2.0] - 2026-12-17

### Added

- Native ads: `NativeAd.load`, laid out with your own views through `<NativeAdView>`, `<NativeAsset>` and `<NativeMediaView>`.
- `native` format for `Admob.testAdUnitId`.
- [Documentation site](https://nitro-ui-admob.otterspark.xyz) with guides and an API reference.

### Changed

- `nitro-core` is now pinned to `1.0.0-alpha.nightly.137.gd4793c40b8b8` (was `1.0.0-alpha.nightly.138.g43e09c161101`), the version NitroUI 0.3.0 through 0.6.1 pin. Apps no longer need `overrides` for `nitro-core` and `nitrogen`: remove them when upgrading, then run `bun install` and `bun run nitro-ui prepare`.

## [0.1.0] - 2026-12-06

### Added

- Banner (`<BannerAd>`), interstitial, rewarded, rewarded interstitial and app open ads on the Google Mobile Ads SDK 13 (iOS) and GMA Next-Gen SDK 1.7 (Android).
- `Admob.setRequestConfiguration` for test devices, max ad content rating, age treatment and personalization; per-request keywords and content URLs.
- Ad expiry (`expiresAt`), `AdPreloader` and `startAppOpenAds`.
- `onAdPaid` revenue events and server-side verification options for rewarded ads.

[Unreleased]: https://github.com/nhonn/nitro-ui-admob/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/nhonn/nitro-ui-admob/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/nhonn/nitro-ui-admob/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/nhonn/nitro-ui-admob/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/nhonn/nitro-ui-admob/releases/tag/v0.1.0
