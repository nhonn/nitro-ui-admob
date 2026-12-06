import type { AdmobAgeRestrictedTreatment } from './AdmobAgeRestrictedTreatment'
import type { AdmobMaxAdContentRating } from './AdmobMaxAdContentRating'
import type { AdmobPersonalization } from './AdmobPersonalization'

/** Settings applied to every ad request, see {@link Admob.setRequestConfiguration}. Omitted fields use SDK defaults. */
export interface AdmobRequestConfiguration {
  /**
   * Devices that receive test ads. Each ID is logged by the SDK on its first ad request.
   * Simulators and emulators always receive test ads.
   */
  testDeviceIds?: string[]
  /** The highest content rating of ads to serve. */
  maxAdContentRating?: AdmobMaxAdContentRating
  /** The age treatment of ad requests. Defaults to `unspecified`. */
  ageRestrictedTreatment?: AdmobAgeRestrictedTreatment
  /** Whether ads may be personalized. Defaults to `default`. */
  personalization?: AdmobPersonalization
}
