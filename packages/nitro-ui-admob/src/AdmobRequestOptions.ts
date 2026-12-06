/** Targeting for a single ad request. */
export interface AdmobRequestOptions {
  /** Keywords describing the app content, such as `sports`. */
  keywords?: string[]
  /** The URL of the content shown next to the ad. */
  contentUrl?: string
  /** URLs of other content in the app, for contextual targeting. */
  neighboringContentUrls?: string[]
}
