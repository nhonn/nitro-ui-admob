import { createElement, useCallback, useState } from 'react'
import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import type { AdmobAdValue } from './AdmobAdValue'
import type { AdmobError } from './AdmobError'
import type { AdmobRequestOptions } from './AdmobRequestOptions'
import type { BannerAdDimensions } from './BannerAdDimensions'
import type { BannerAdSize } from './BannerAdSize'
import { BannerAdView } from './BannerAdView.nitro'

/** Props for a {@link BannerAd}. */
export interface BannerAdProps extends Omit<SharedViewProps, 'children'> {
  /** The AdMob ad unit ID. */
  adUnitId: string
  /** Defaults to `anchoredAdaptive`, which uses the width the view is laid out with. */
  size?: BannerAdSize
  /** Targeting for the ad requests. Changing its contents loads a new ad. */
  requestOptions?: AdmobRequestOptions
  /** Called when an ad loaded, with its size. */
  onAdLoaded?: (dimensions: BannerAdDimensions) => void
  /** Called when an ad request failed. */
  onAdFailedToLoad?: (error: AdmobError) => void
  /** Called when the SDK recorded an impression. */
  onAdImpression?: () => void
  /** Called when the SDK recorded a click. */
  onAdClicked?: () => void
  /** Called with the estimated revenue of an impression. */
  onAdPaid?: (value: AdmobAdValue) => void
  /** Called when the ad opened an overlay over the app. */
  onAdOpened?: () => void
  /** Called when the overlay opened by the ad was dismissed. */
  onAdClosed?: () => void
  /** Called with the ad size before each request. */
  onSizeChange?: (dimensions: BannerAdDimensions) => void
}

interface BannerAdHostProps extends BannerAdProps {
  size: BannerAdSize
}

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    NitroAdmobBannerAd: { view: BannerAdView; props: BannerAdHostProps }
  }
}

const BannerAdHost = registerView('NitroAdmobBannerAd', () => new BannerAdView(), {
  ...viewPropsSetters,
  adUnitId: (view, value) => {
    view.adUnitId = value
  },
  size: (view, value) => {
    view.size = value
  },
  requestOptions: (view, value) => {
    view.requestOptions = value
  },
  onAdLoaded: (view, value) => {
    view.onAdLoaded = value
  },
  onAdFailedToLoad: (view, value) => {
    view.onAdFailedToLoad = value
  },
  onAdImpression: (view, value) => {
    view.onAdImpression = value
  },
  onAdClicked: (view, value) => {
    view.onAdClicked = value
  },
  onAdPaid: (view, value) => {
    view.onAdPaid = value
  },
  onAdOpened: (view, value) => {
    view.onAdOpened = value
  },
  onAdClosed: (view, value) => {
    view.onAdClosed = value
  },
  onSizeChange: (view, value) => {
    view.onSizeChange = value
  },
})

const fixedSizes: Record<Exclude<BannerAdSize, 'anchoredAdaptive'>, BannerAdDimensions> = {
  banner: { width: 320, height: 50 },
  largeBanner: { width: 320, height: 100 },
  mediumRectangle: { width: 300, height: 250 },
  fullBanner: { width: 468, height: 60 },
  leaderboard: { width: 728, height: 90 },
}

function attach(view: BannerAdView | null) {
  if (view === null) return undefined
  return () => view.destroy()
}

/**
 * A banner ad. Fixed sizes lay out at their ad size; `anchoredAdaptive` takes its laid-out width and reports its
 * height. Layout props override the size-derived width and height.
 */
export function BannerAd(props: BannerAdProps) {
  const { size = 'anchoredAdaptive', layout, onSizeChange, ...rest } = props
  const [adaptiveHeight, setAdaptiveHeight] = useState(0)
  const handleSizeChange = useCallback(
    (dimensions: BannerAdDimensions) => {
      setAdaptiveHeight(dimensions.height)
      onSizeChange?.(dimensions)
    },
    [onSizeChange],
  )
  const sizeLayout = size === 'anchoredAdaptive' ? { height: adaptiveHeight } : fixedSizes[size]
  return createElement(BannerAdHost, {
    ...rest,
    size,
    onSizeChange: handleSizeChange,
    ref: attach,
    layout: { ...sizeLayout, ...layout },
  })
}
