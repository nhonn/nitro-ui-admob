import { createElement, useCallback, useLayoutEffect, useState } from 'react'
import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import type { View } from 'nitro-ui-renderer/hybrids'
import type { NativeAd } from './NativeAd.nitro'
import { NativeAdContainerView } from './NativeAdContainerView.nitro'
import { NativeAdContext } from './NativeAdContext'
import type { NativeAdMediaView } from './NativeAdMediaView.nitro'
import { NativeAdRegistration } from './NativeAdRegistration'

/** Props for a {@link NativeAdView}. */
export interface NativeAdViewProps extends SharedViewProps {
  /** The loaded ad its children display. */
  nativeAd: NativeAd
}

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    NitroAdmobNativeAd: { view: NativeAdContainerView; props: SharedViewProps }
  }
}

const NativeAdHost = registerView(
  'NitroAdmobNativeAd',
  () => new NativeAdContainerView(),
  viewPropsSetters,
)

/**
 * Lays out a {@link NativeAd}: wrap each displayed asset in a {@link NativeAsset} and show the main image or video
 * with a {@link NativeMediaView}. The SDK records impressions and handles taps on the registered assets, so do not
 * attach gesture recognizers to them. Call `nativeAd.destroy()` once no view shows the ad.
 */
export function NativeAdView(props: NativeAdViewProps) {
  const { nativeAd, children, ...rest } = props
  const [registration] = useState(
    () => new NativeAdRegistration<NativeAd, View, NativeAdMediaView>(),
  )
  const attach = useCallback(
    (container: NativeAdContainerView | null) => {
      if (container === null) return undefined
      registration.attach(container)
      return () => registration.detach()
    },
    [registration],
  )
  useLayoutEffect(() => {
    registration.setNativeAd(nativeAd)
  }, [registration, nativeAd])
  return createElement(
    NativeAdContext,
    { value: registration },
    createElement(NativeAdHost, { ...rest, ref: attach }, children),
  )
}
