---
title: RewardedInterstitialAd
description: A rewarded full-screen ad shown at transition points without an opt-in.
---

# RewardedInterstitialAd

```ts
import { RewardedInterstitialAd } from 'nitro-ui-admob'
```

A full-screen ad shown at transition points that grants a reward when watched, without an opt-in. Each loaded ad can be shown once, within one hour of loading. Guide: [rewarded ads](../guides/rewarded-ads.md#rewarded-interstitial).

It has the same members as [`RewardedAd`](./rewarded-ad.md); only `load` resolves with a `RewardedInterstitialAd`.

| Member                                                                                           | Description                                                            |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| [`load(adUnitId, options?)`](#load)                                                              | Loads an ad.                                                           |
| [`expiresAt`](./rewarded-ad.md#expiresat)                                                        | When the ad expires, one hour after loading.                           |
| [`reward`](./rewarded-ad.md#reward)                                                              | The reward the ad grants.                                              |
| [`onUserEarnedReward`](./rewarded-ad.md#onuserearnedreward)                                      | Called when the user earned the reward.                                |
| [`setServerSideVerificationOptions(options)`](./rewarded-ad.md#setserversideverificationoptions) | Data for your server-side verification callback. Call before `show()`. |
| [`show()`](./rewarded-ad.md#show)                                                                | Presents the ad once; throws if shown or expired.                      |
| [Callbacks](./rewarded-ad.md#callbacks)                                                          | The shared full-screen events.                                         |

## load

```ts
static load(adUnitId: string, options?: AdmobRequestOptions): Promise<RewardedInterstitialAd>
```

Loads an ad, starting the SDK if needed. `options` is an [`AdmobRequestOptions`](./types.md#admobrequestoptions). Rejects with `"<code>: <message>"` from the SDK.

```ts
const ad = await RewardedInterstitialAd.load(Admob.testAdUnitId('rewardedInterstitial'))
ad.onUserEarnedReward = (reward) => grant(reward.amount, reward.type)
ad.show()
```
