import { createElement, useCallback } from 'react'
import { View, type ViewProps, type ViewRef } from 'nitro-ui-renderer'
import type { NativeAdAsset } from './NativeAdAsset'
import { useNativeAdRegistration } from './NativeAdContext'

/** Props for a {@link NativeAsset}. */
export interface NativeAssetProps extends ViewProps {
  /** The ad asset this view displays. */
  asset: NativeAdAsset
}

/**
 * A view inside a {@link NativeAdView} that displays one asset of its ad, for example a `Text` with the headline.
 * The SDK handles taps on it.
 */
export function NativeAsset(props: NativeAssetProps) {
  const { asset, ...rest } = props
  const registration = useNativeAdRegistration()
  const attach = useCallback(
    (view: ViewRef | null) => {
      if (view === null) return undefined
      registration.setAssetView(asset, view)
      return () => registration.removeAssetView(asset, view)
    },
    [registration, asset],
  )
  return createElement(View, { ...rest, ref: attach })
}
