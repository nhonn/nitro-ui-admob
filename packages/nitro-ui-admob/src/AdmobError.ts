/** An error reported by the Google Mobile Ads SDK. */
export interface AdmobError {
  /**
   * The numeric `GADErrorCode` as a string on iOS, the SDK `ErrorCode` name on Android,
   * or `initialization-failed` when the SDK could not start.
   */
  code: string
  /** A description of the error from the SDK. */
  message: string
}
