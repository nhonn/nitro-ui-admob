import { expect, jest, test } from 'bun:test'
import type { NativeAdAsset } from './NativeAdAsset'
import { NativeAdRegistration, type NativeAdContainer } from './NativeAdRegistration'

interface FakeView {
  name: string
}

interface FakeAd {
  id: number
}

function fakeContainer() {
  return {
    setAssetView: jest.fn((_asset: NativeAdAsset, _view?: FakeView) => {}),
    setMediaView: jest.fn((_view?: FakeView) => {}),
    registerAd: jest.fn((_nativeAd: FakeAd) => {}),
    unregisterAd: jest.fn(() => {}),
  } satisfies NativeAdContainer<FakeAd, FakeView, FakeView>
}

const headline: FakeView = { name: 'headline' }
const media: FakeView = { name: 'media' }
const ad: FakeAd = { id: 1 }

test('views set before attach are pushed on attach and registered once the ad is set', () => {
  const registration = new NativeAdRegistration<FakeAd, FakeView, FakeView>()
  const container = fakeContainer()
  registration.setAssetView('headline', headline)
  registration.setMediaView(media)
  registration.attach(container)

  expect(container.setAssetView.mock.calls).toEqual([['headline', headline]])
  expect(container.setMediaView.mock.calls).toEqual([[media]])
  expect(container.registerAd).not.toHaveBeenCalled()

  registration.setNativeAd(ad)
  registration.setNativeAd(ad)
  expect(container.registerAd.mock.calls).toEqual([[ad]])
})

test('an asset view set after registration registers the ad again', () => {
  const registration = new NativeAdRegistration<FakeAd, FakeView, FakeView>()
  const container = fakeContainer()
  registration.attach(container)
  registration.setNativeAd(ad)
  container.registerAd.mockClear()

  const body: FakeView = { name: 'body' }
  registration.setAssetView('body', body)
  expect(container.setAssetView.mock.calls).toEqual([['body', body]])
  expect(container.registerAd.mock.calls).toEqual([[ad]])
  expect(container.setAssetView.mock.invocationCallOrder[0]).toBeLessThan(
    container.registerAd.mock.invocationCallOrder[0] ?? 0,
  )
})

test('removing a view that no longer displays the asset leaves the container alone', () => {
  const registration = new NativeAdRegistration<FakeAd, FakeView, FakeView>()
  const container = fakeContainer()
  registration.attach(container)
  registration.setNativeAd(ad)
  const replacement: FakeView = { name: 'replacement' }
  registration.setAssetView('headline', headline)
  registration.setAssetView('headline', replacement)
  container.setAssetView.mockClear()
  container.registerAd.mockClear()

  registration.removeAssetView('headline', headline)
  expect(container.setAssetView).not.toHaveBeenCalled()
  expect(container.registerAd).not.toHaveBeenCalled()
})

test('detach unregisters once, silences removals and a later attach registers the remaining views', () => {
  const registration = new NativeAdRegistration<FakeAd, FakeView, FakeView>()
  const first = fakeContainer()
  const body: FakeView = { name: 'body' }
  registration.setAssetView('headline', headline)
  registration.setAssetView('body', body)
  registration.setMediaView(media)
  registration.attach(first)
  registration.setNativeAd(ad)

  registration.detach()
  registration.detach()
  expect(first.unregisterAd).toHaveBeenCalledTimes(1)

  first.setAssetView.mockClear()
  first.setMediaView.mockClear()
  first.registerAd.mockClear()
  registration.removeAssetView('body', body)
  registration.removeMediaView(media)
  expect(first.setAssetView).not.toHaveBeenCalled()
  expect(first.setMediaView).not.toHaveBeenCalled()
  expect(first.registerAd).not.toHaveBeenCalled()

  const second = fakeContainer()
  registration.attach(second)
  expect(second.setAssetView.mock.calls).toEqual([['headline', headline]])
  expect(second.setMediaView.mock.calls).toEqual([[undefined]])
  expect(second.registerAd.mock.calls).toEqual([[ad]])
})
