# Contributing

Thanks for helping improve `nitro-ui-admob`. Bug reports, fixes and documentation improvements are welcome. Report a bug with the [bug template](https://github.com/nhonn/nitro-ui-admob/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.4.4 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install          # links the workspace, generates bindings and prepares the example
```

| Path                                              | Contents                                                |
| ------------------------------------------------- | ------------------------------------------------------- |
| `packages/nitro-ui-admob/src`                     | The TypeScript API and the `Admob.nitro.ts` Nitro spec. |
| `packages/nitro-ui-admob/ios`                     | The Swift implementation.                               |
| `packages/nitro-ui-admob/android/src/main/java/…` | The Kotlin implementation.                              |
| `example`                                         | A NitroUI app that calls the API, and the native tests. |

After changing `Admob.nitro.ts` or a type it imports, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check   # `bun run format` fixes formatting
bun run typecheck
bun run test
```

`bun install` sets up a pre-commit hook (`.githooks/pre-commit`) that runs the lint, format and typecheck checks.

`bun run test` runs the TypeScript unit tests, `src/**/*.test.ts`. Native behaviour is covered by [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests in `example/__tests__`, which run inside the example app:

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```

CI builds the example and runs the harness tests on an iOS simulator and an Android emulator. Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.

## Documentation site

The [documentation site](https://nitro-ui-admob.otterspark.xyz) lives in `website/`, outside the Bun workspace, with its own dependencies:

```sh
cd website
bun install
bun run start        # dev server at http://localhost:3000
bun run build        # production build; fails on broken links
bun run deploy       # build, then upload build/ to Cloudflare Workers (maintainers)
```

Update the matching docs page when you change public API or behaviour.

## Pull requests

- Keep the Swift and Kotlin implementations in step. If a behaviour differs between platforms, document it in the package README.
- Add an entry under `## [Unreleased]` in [`packages/nitro-ui-admob/CHANGELOG.md`](packages/nitro-ui-admob/CHANGELOG.md) for user-visible changes.
- Add or update harness tests for native behaviour.

## Releasing

Maintainers release from `main`:

1. Move the `[Unreleased]` entries in the changelog under a new version heading and update the compare links.
2. Bump `version` in `packages/nitro-ui-admob/package.json`.
3. Tag the commit `vX.Y.Z`, then run `bun publish` in `packages/nitro-ui-admob`.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
