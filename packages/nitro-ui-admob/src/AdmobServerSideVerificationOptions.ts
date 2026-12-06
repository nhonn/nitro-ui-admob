/** Data AdMob forwards to your server-side verification callback when the user earns a reward. */
export interface AdmobServerSideVerificationOptions {
  /** Your identifier of the user. */
  userId?: string
  /** Any data to pass to your server. */
  customData?: string
}
