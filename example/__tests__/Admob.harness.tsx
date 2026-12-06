import { Admob, BannerAd, type BannerAdDimensions } from 'nitro-ui-admob'
import { describe, expect, fn, it, render, waitFor } from 'nitro-ui-harness'

// Runs inside the example app against the native module. Ad requests depend on the network, so only sizes are asserted.
describe('Admob', () => {
  it('returns Google sample ad unit IDs', () => {
    expect(Admob.testAdUnitId('banner')).toMatch(/^ca-app-pub-3940256099942544\/\d+$/)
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
})
