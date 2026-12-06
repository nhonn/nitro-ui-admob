internal import GoogleMobileAds

extension AdmobRequestConfiguration {
  /// Writes every field to the SDK configuration; omitted fields reset to the SDK defaults.
  func apply(to configuration: RequestConfiguration) {
    configuration.testDeviceIdentifiers = testDeviceIds
    switch maxAdContentRating {
    case .general:
      configuration.maxAdContentRating = .general
    case .parentalguidance:
      configuration.maxAdContentRating = .parentalGuidance
    case .teen:
      configuration.maxAdContentRating = .teen
    case .matureaudience:
      configuration.maxAdContentRating = .matureAudience
    case nil:
      configuration.maxAdContentRating = nil
    }
    switch ageRestrictedTreatment {
    case .child:
      configuration.ageRestrictedTreatment = .child
    case .teen:
      configuration.ageRestrictedTreatment = .teen
    case .unspecified, nil:
      configuration.ageRestrictedTreatment = .unspecified
    }
    switch personalization {
    case .enabled:
      configuration.publisherPrivacyPersonalizationState = .enabled
    case .disabled:
      configuration.publisherPrivacyPersonalizationState = .disabled
    case .default, nil:
      configuration.publisherPrivacyPersonalizationState = .default
    }
  }
}
