import { NativeAdView, NativeAsset, NativeMediaView, type NativeAd } from 'nitro-ui-admob'
import { Image, Text, View } from 'nitro-ui-renderer'

interface NativeAdCardProps {
  nativeAd: NativeAd
}

/** A native ad laid out as a card: icon, headline, media, body and call-to-action. The SDK handles taps. */
export function NativeAdCard({ nativeAd }: NativeAdCardProps) {
  return (
    <NativeAdView
      nativeAd={nativeAd}
      layout={{ marginTop: 24, padding: 12 }}
      style={{ cornerRadius: 12, background: 0xf1f3f4ff }}
    >
      <View layout={{ flexDirection: 'row', alignItems: 'center' }}>
        {nativeAd.icon !== undefined && (
          <NativeAsset asset="icon" layout={{ marginRight: 8 }}>
            <Image image={nativeAd.icon} layout={{ width: 40, height: 40 }} />
          </NativeAsset>
        )}
        <NativeAsset asset="headline" layout={{ flex: 1 }}>
          <Text fontWeight="semibold" color="black">
            {nativeAd.headline ?? ''}
          </Text>
        </NativeAsset>
        {/* AdMob policy requires an ad attribution badge. */}
        <Text fontSize={12} color={0x666666ff} layout={{ marginLeft: 8 }}>
          Ad
        </Text>
      </View>
      <NativeMediaView
        layout={{
          marginTop: 8,
          aspectRatio: nativeAd.mediaAspectRatio > 0 ? nativeAd.mediaAspectRatio : 16 / 9,
        }}
      />
      {nativeAd.body !== undefined && (
        <NativeAsset asset="body" layout={{ marginTop: 8 }}>
          <Text color={0x333333ff}>{nativeAd.body}</Text>
        </NativeAsset>
      )}
      {nativeAd.callToAction !== undefined && (
        <NativeAsset
          asset="callToAction"
          style={{ cornerRadius: 12, background: 0x1a73e8ff }}
          layout={{
            marginTop: 12,
            paddingVertical: 12,
            paddingHorizontal: 16,
            alignItems: 'center',
          }}
        >
          <Text color="white" fontWeight="semibold">
            {nativeAd.callToAction}
          </Text>
        </NativeAsset>
      )}
    </NativeAdView>
  )
}
