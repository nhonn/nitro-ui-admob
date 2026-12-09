---
title: RewardedInterstitialAd
description: A rewarded full-screen ad shown at transition points without an opt-in.
---

```ts
import { RewardedInterstitialAd } from 'nitro-ui-admob'
```

A full-screen ad shown at transition points that grants a reward when watched, without an opt-in. Each loaded ad can be shown once, within one hour of loading. Guide: [rewarded ads](/docs/guides/rewarded-ads#rewarded-interstitial).

It has the same members as [`RewardedAd`](/docs/api/rewarded-ad); only `load` resolves with a `RewardedInterstitialAd`.

| Member                                                                                                | Description                                                            |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [`load(adUnitId, options?)`](#load)                                                                   | Loads an ad.                                                           |
| [`expiresAt`](/docs/api/rewarded-ad#expiresat)                                                        | When the ad expires, one hour after loading.                           |
| [`reward`](/docs/api/rewarded-ad#reward)                                                              | The reward the ad grants.                                              |
| [`onUserEarnedReward`](/docs/api/rewarded-ad#onuserearnedreward)                                      | Called when the user earned the reward.                                |
| [`setServerSideVerificationOptions(options)`](/docs/api/rewarded-ad#setserversideverificationoptions) | Data for your server-side verification callback. Call before `show()`. |
| [`show()`](/docs/api/rewarded-ad#show)                                                                | Presents the ad once; throws if shown or expired.                      |
| [Callbacks](/docs/api/rewarded-ad#callbacks)                                                          | The shared full-screen events.                                         |

## load

```ts
static load(adUnitId: string, options?: AdmobRequestOptions): Promise<RewardedInterstitialAd>
```

Loads an ad, starting the SDK if needed. `options` is an [`AdmobRequestOptions`](/docs/api/types#admobrequestoptions). Rejects with `"<code>: <message>"` from the SDK.

```ts
const ad = await RewardedInterstitialAd.load(Admob.testAdUnitId('rewardedInterstitial'))
ad.onUserEarnedReward = (reward) => grant(reward.amount, reward.type)
ad.show()
```
