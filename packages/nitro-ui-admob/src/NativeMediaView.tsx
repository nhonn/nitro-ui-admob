import { useCallback, type Ref } from 'react'
import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import { useNativeAdRegistration } from './NativeAdContext'
import { NativeAdMediaView } from './NativeAdMediaView.nitro'

type NativeMediaViewHostProps = Omit<SharedViewProps, 'children'>

/** Props for a {@link NativeMediaView}. */
export interface NativeMediaViewProps extends NativeMediaViewHostProps {
  /** Receives the native view, for example to read `hasMediaContent`. Keep it stable: a new ref rebinds the media. */
  ref?: Ref<NativeAdMediaView>
}

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    NitroAdmobNativeAdMedia: { view: NativeAdMediaView; props: NativeMediaViewHostProps }
  }
}

const NativeMediaViewHost = registerView(
  'NitroAdmobNativeAdMedia',
  () => new NativeAdMediaView(),
  viewPropsSetters,
)

/**
 * Shows the main image or video of the ad of the enclosing {@link NativeAdView}. Give it an explicit size through
 * `layout`, for example `aspectRatio: nativeAd.mediaAspectRatio`; AdMob requires at least 120×120 for video.
 */
export function NativeMediaView(props: NativeMediaViewProps) {
  const { ref, ...rest } = props
  const registration = useNativeAdRegistration()
  const attach = useCallback(
    (view: NativeAdMediaView | null) => {
      if (view === null) return undefined
      registration.setMediaView(view)
      let releaseRef: (() => void) | undefined
      if (typeof ref === 'function') {
        const cleanup = ref(view)
        releaseRef = typeof cleanup === 'function' ? cleanup : () => ref(null)
      } else if (ref) {
        ref.current = view
        releaseRef = () => {
          ref.current = null
        }
      }
      return () => {
        releaseRef?.()
        registration.removeMediaView(view)
      }
    },
    [registration, ref],
  )
  return <NativeMediaViewHost {...rest} ref={attach} />
}
