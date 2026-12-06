internal import Foundation
internal import GoogleMobileAds

extension AdValue {
  /// The value as reported to JavaScript, in micros of the currency.
  var admobAdValue: AdmobAdValue {
    let precision: AdmobAdValuePrecision
    switch self.precision {
    case .estimated:
      precision = .estimated
    case .publisherProvided:
      precision = .publisherprovided
    case .precise:
      precision = .precise
    default:
      precision = .unknown
    }
    return AdmobAdValue(
      valueMicros: value.multiplying(byPowerOf10: 6).doubleValue,
      currencyCode: currencyCode,
      precision: precision
    )
  }
}
