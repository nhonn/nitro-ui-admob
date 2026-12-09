import { createRef, type RefObject } from 'react'
import {
  Admob,
  BannerAd,
  NativeAd,
  NativeAdView,
  NativeAsset,
  NativeMediaView,
  type BannerAdDimensions,
  type NativeAdMediaView,
} from 'nitro-ui-admob'
import { describe, expect, fn, it, render, waitFor } from 'nitro-ui-harness'
import { Text } from 'nitro-ui-renderer'

// Runs inside the example app against the native module. Ad requests depend on the network, so only sizes,
// registration and media binding are asserted.
describe('Admob', () => {
  it('returns Google sample ad unit IDs', () => {
    expect(Admob.testAdUnitId('banner')).toMatch(/^ca-app-pub-3940256099942544\/\d+$/)
    expect(Admob.testAdUnitId('native')).toMatch(/^ca-app-pub-3940256099942544\/\d+$/)
  })

  it('initializes the SDK', async () => {
    Admob.setRequestConfiguration({ maxAdContentRating: 'general', personalization: 'disabled' })
    await expect(Admob.initialize()).resolves.toBeUndefined()
    expect(Admob.isShowingFullScreenAd).toBe(false)
  }, 30000)

  it('sizes a fixed banner', async () => {
    const onSizeChange = fn((_dimensions: BannerAdDimensions) => undefined)
    await render(
      <BannerAd
        adUnitId={Admob.testAdUnitId('banner')}
        size="mediumRectangle"
        onSizeChange={onSizeChange}
      />,
    )
    await waitFor(() => expect(onSizeChange).toHaveBeenCalledWith({ width: 300, height: 250 }), {
      timeout: 20000,
    })
  }, 30000)

  it('sizes an adaptive banner to its width', async () => {
    const onSizeChange = fn((_dimensions: BannerAdDimensions) => undefined)
    await render(<BannerAd adUnitId={Admob.testAdUnitId('banner')} onSizeChange={onSizeChange} />)
    await waitFor(() => expect(onSizeChange).toHaveBeenCalled(), { timeout: 20000 })
    const dimensions = onSizeChange.mock.lastCall?.[0]
    expect(dimensions?.width).toBeGreaterThan(0)
    expect(dimensions?.height).toBeGreaterThanOrEqual(50)
  }, 30000)

  it('binds a native ad, moves its media to a replacement view and releases it on unmount', async () => {
    const nativeAd = await NativeAd.load(Admob.testAdUnitId('native'))
    try {
      expect(nativeAd.headline?.length).toBeGreaterThan(0)
      const onAdImpression = fn(() => undefined)
      nativeAd.onAdImpression = onAdImpression
      const card = (media: RefObject<NativeAdMediaView | null>, key: string) => (
        <NativeAdView nativeAd={nativeAd}>
          <NativeAsset asset="headline">
            <Text>{nativeAd.headline ?? ''}</Text>
          </NativeAsset>
          <NativeMediaView key={key} ref={media} layout={{ width: 300, height: 200 }} />
        </NativeAdView>
      )

      const firstRef = createRef<NativeAdMediaView>()
      const { rerender, unmount } = await render(card(firstRef, 'first'))
      const first = firstRef.current
      await waitFor(() => expect(first?.hasMediaContent).toBe(true), { timeout: 5000 })
      // The SDK records an impression only for a registered ad view on screen.
      await waitFor(() => expect(onAdImpression).toHaveBeenCalled(), { timeout: 20000 })

      const secondRef = createRef<NativeAdMediaView>()
      await rerender(card(secondRef, 'second'))
      const second = secondRef.current
      expect(second).not.toBe(first)
      expect(first?.hasMediaContent).toBe(false)
      await waitFor(() => expect(second?.hasMediaContent).toBe(true), { timeout: 5000 })

      await unmount()
      expect(second?.hasMediaContent).toBe(false)
    } finally {
      nativeAd.destroy()
    }
  }, 30000)
})
