import { createContext, useContext } from 'react'
import type { View } from 'nitro-ui-renderer/hybrids'
import type { NativeAd } from './NativeAd.nitro'
import type { NativeAdMediaView } from './NativeAdMediaView.nitro'
import type { NativeAdRegistration } from './NativeAdRegistration'

/** The registration of the closest {@link NativeAdView}. */
export type NativeAdViewRegistration = NativeAdRegistration<NativeAd, View, NativeAdMediaView>

export const NativeAdContext = createContext<NativeAdViewRegistration | undefined>(undefined)

/** The registration of the closest {@link NativeAdView}. @throws Outside of one. */
export function useNativeAdRegistration(): NativeAdViewRegistration {
  const registration = useContext(NativeAdContext)
  if (registration === undefined) {
    throw new Error('NativeAsset and NativeMediaView must be rendered inside a NativeAdView.')
  }
  return registration
}
