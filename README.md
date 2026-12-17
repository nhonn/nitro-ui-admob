# nitro-ui-admob

[![CI](https://github.com/nhonn/nitro-ui-admob/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-ui-admob/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-ui-admob)](https://www.npmjs.com/package/nitro-ui-admob)

Google Mobile Ads (AdMob) for [NitroUI](https://nitro-ui.com) apps (banner, native, interstitial, rewarded, rewarded interstitial and app open ads), built with Nitro 1.0 (`nitro-core` `1.0.0-alpha.nightly.137`).

```sh
bun add nitro-ui-admob
```

Requires `nitro-ui-renderer` 0.3.0 or later. Documentation: [nitro-ui-admob.otterspark.xyz](https://nitro-ui-admob.otterspark.xyz). Setup and API summary: [package README](packages/nitro-ui-admob/README.md).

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

## License

[MIT](LICENSE)
