import { useCallback, useEffect, useState } from 'react'
import {
  AdPreloader,
  Admob,
  BannerAd,
  InterstitialAd,
  NativeAd,
  RewardedAd,
  RewardedInterstitialAd,
  startAppOpenAds,
  type AdmobReward,
} from 'nitro-ui-admob'
import {
  ScrollView,
  ScrollViewContent,
  Text,
  useColorScheme,
  useSafeAreaInsets,
} from 'nitro-ui-renderer'

import { adUnitId } from './adUnits'
import { Button } from './Button'
import { NativeAdCard } from './NativeAdCard'

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error)
}

export function App() {
  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? 'white' : 'black'
  const [status, setStatus] = useState('Starting the Google Mobile Ads SDK...')
  const [nativeAd, setNativeAd] = useState<NativeAd>()
  const [interstitials] = useState(
    () => new AdPreloader(() => InterstitialAd.load(adUnitId('interstitial'))),
  )
  const [rewardedAds] = useState(
    () => new AdPreloader(() => RewardedAd.load(adUnitId('rewarded'))),
  )

  useEffect(() => {
    Admob.setRequestConfiguration({ maxAdContentRating: 'general' })
    Admob.initialize().then(
      () => setStatus('Ready. Background and reopen the app for an app open ad.'),
      (error: unknown) => setStatus(errorMessage(error)),
    )
    interstitials.start()
    rewardedAds.start()
    const stopAppOpenAds = startAppOpenAds({
      adUnitId: adUnitId('appOpen'),
      onWillShow: (ad) => {
        ad.onAdDismissed = () => setStatus('App open ad dismissed.')
      },
    })
    return () => {
      interstitials.stop()
      rewardedAds.stop()
      stopAppOpenAds()
    }
  }, [interstitials, rewardedAds])

  useEffect(() => {
    let loaded: NativeAd | undefined
    let active = true
    NativeAd.load(adUnitId('native')).then(
      (ad) => {
        if (!active) {
          ad.destroy()
          return
        }
        ad.onAdClicked = () => setStatus('Native ad clicked.')
        loaded = ad
        setNativeAd(ad)
      },
      (error: unknown) => setStatus(errorMessage(error)),
    )
    return () => {
      active = false
      loaded?.destroy()
    }
  }, [])

  const onRewarded = useCallback(
    (reward: AdmobReward) => setStatus(`Earned ${reward.amount} ${reward.type}.`),
    [],
  )

  const showInterstitial = useCallback(() => {
    const ad = interstitials.take()
    if (ad === undefined) {
      setStatus('No interstitial is ready yet.')
      return
    }
    ad.onAdDismissed = () => setStatus('Interstitial dismissed.')
    ad.onAdFailedToShow = (error) => setStatus(error.message)
    ad.show()
  }, [interstitials])

  const showRewarded = useCallback(() => {
    const ad = rewardedAds.take()
    if (ad === undefined) {
      setStatus('No rewarded ad is ready yet.')
      return
    }
    ad.onUserEarnedReward = onRewarded
    ad.onAdFailedToShow = (error) => setStatus(error.message)
    ad.show()
  }, [rewardedAds, onRewarded])

  const showRewardedInterstitial = useCallback(() => {
    setStatus('Loading rewarded interstitial...')
    RewardedInterstitialAd.load(adUnitId('rewardedInterstitial'), {
      keywords: ['games'],
    }).then(
      (ad) => {
        ad.setServerSideVerificationOptions({ userId: 'example-user' })
        ad.onUserEarnedReward = onRewarded
        ad.onAdFailedToShow = (error) => setStatus(error.message)
        ad.show()
      },
      (error: unknown) => setStatus(errorMessage(error)),
    )
  }, [onRewarded])

  return (
    <ScrollView layout={{ flex: 1 }}>
      <ScrollViewContent
        layout={{
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          nitro-ui-admob
        </Text>
        <Text color={0x666666ff} layout={{ marginTop: 8 }}>
          {status}
        </Text>
        <Button title="Show interstitial" onPress={showInterstitial} />
        <Button title="Show rewarded" onPress={showRewarded} />
        <Button title="Show rewarded interstitial" onPress={showRewardedInterstitial} />
        <BannerAd
          adUnitId={adUnitId('banner')}
          layout={{ marginTop: 24 }}
          onAdFailedToLoad={(error) => setStatus(error.message)}
        />
        <BannerAd
          adUnitId={adUnitId('banner')}
          size="mediumRectangle"
          layout={{ marginTop: 24 }}
        />
        {nativeAd !== undefined && <NativeAdCard nativeAd={nativeAd} />}
      </ScrollViewContent>
    </ScrollView>
  )
}
