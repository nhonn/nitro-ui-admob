import type { AdmobAdValuePrecision } from './AdmobAdValuePrecision'

/** The estimated revenue of one ad impression. */
export interface AdmobAdValue {
  /** The value in millionths of `currencyCode`. */
  valueMicros: number
  /** The ISO 4217 currency code, such as `USD`. */
  currencyCode: string
  precision: AdmobAdValuePrecision
}
