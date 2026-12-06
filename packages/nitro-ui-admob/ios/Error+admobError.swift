internal import Foundation

extension Error {
  /// The SDK error as reported to JavaScript: the numeric error code and its description.
  var admobError: AdmobError {
    return AdmobError(code: String((self as NSError).code), message: localizedDescription)
  }
}
