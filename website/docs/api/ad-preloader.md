---
title: AdPreloader
description: Keeps one full-screen ad ready.
---

# AdPreloader

```ts
import { AdPreloader } from 'nitro-ui-admob'
```

```ts
class AdPreloader<Ad extends { readonly expiresAt: number }>
```

Keeps one full-screen ad ready. After [`start`](#start) it loads an ad, replaces it when it expires, retries failed loads with exponential backoff (5 seconds doubling up to 5 minutes), and loads the next ad when one is taken. Works with every full-screen class. Guide: [preloading](../guides/preloading.md).

| Member                                            | Description                              |
| ------------------------------------------------- | ---------------------------------------- |
| [`constructor(load, onLoadError?)`](#constructor) | Creates a stopped preloader.             |
| [`start()`](#start)                               | Starts loading.                          |
| [`take()`](#take)                                 | Returns the ready ad and loads the next. |
| [`isReady`](#isready)                             | Whether `take()` returns an ad.          |
| [`stop()`](#stop)                                 | Stops loading and drops the ready ad.    |

## constructor

```ts
constructor(load: () => Promise<Ad>, onLoadError?: (error: unknown) => void)
```

`load` loads one ad, for example `() => InterstitialAd.load(adUnitId)`. `onLoadError` is called with each failed load. Nothing loads until [`start`](#start).

## start

```ts
start(): void
```

Starts loading. Idempotent.

## take

```ts
take(): Ad | undefined
```

Returns the ready ad, or `undefined` if none is ready, and starts loading the next one.

## isReady

```ts
get isReady(): boolean
```

Whether [`take`](#take) returns an ad: one is loaded and its `expiresAt` has not passed.

## stop

```ts
stop(): void
```

Stops loading and drops the ready ad. A load in flight finishes, but its ad is discarded. Call `start()` to resume.
