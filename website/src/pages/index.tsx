// Marketing homepage in the MiniMax layout: hero, vibrant product matrix, white feature tiles,
// tabbed code showcase, stats strip, coral promo card. Replace every {{...}} and the content arrays
// with facts from the project; every claim must be checkable in its README or source.
import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-ui-admob'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>0.2.0</span>
        <span>Nitro 1.0 · iOS and Android</span>
      </div>
      {/* 80px display, -2px tracking: keep it to two short lines. */}
      <h1 className={styles.heroTitle}>
        AdMob for
        <br />
        NitroUI apps
      </h1>
      <p className={styles.heroSubtitle}>
        Banner, native, interstitial, rewarded, rewarded interstitial and app open ads on the Google
        Mobile Ads SDK 13 (iOS) and the GMA Next-Gen SDK (Android), with typed Swift and Kotlin
        implementations.
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/admob">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  /** Short: ~16 characters per line at 32px in a 280px card. Long identifiers go in the eyebrow. */
  title: string
  tagline: string
  to: string
  /** Big 44px mark at the card bottom: a short word or number such as "iOS 16+". */
  mark: string
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'InterstitialAd · RewardedAd',
    title: 'Full-screen ads',
    tagline: 'Load, show once, get typed events. Each ad expires one hour after loading.',
    to: '/docs/guides/full-screen-ads',
    mark: '1 h',
  },
  {
    tone: 'blue',
    eyebrow: '<BannerAd>',
    title: 'Banner ads',
    tagline: 'A NitroUI view that sizes itself: adaptive to its width, or one of five fixed sizes.',
    to: '/docs/guides/banner-ads',
    mark: '6 sizes',
  },
  {
    tone: 'magenta',
    eyebrow: 'startAppOpenAds',
    title: 'App open ads',
    tagline: 'Shown on each return from the background, never on a cold start.',
    to: '/docs/guides/app-open-ads',
    mark: '4 h',
  },
  {
    tone: 'dark',
    eyebrow: '<NativeAdView>',
    title: 'Native ads',
    tagline: 'Lay out headline, media and call to action with your own NitroUI views.',
    to: '/docs/guides/native-ads',
    mark: '8 assets',
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Every AdMob format</h2>
        <p className={styles.sectionSubtitle}>
          One package for the six formats, plus the helpers Google recommends around them.
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>
              <span className={styles.cardMarkText}>{product.mark}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Line icons for feature tiles; pick per feature. */
const icons = {
  user: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  ),
  lock: (
    <svg {...iconProps}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  server: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  refresh: (
    <svg {...iconProps}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </svg>
  ),
  shield: (
    <svg {...iconProps}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  warning: (
    <svg {...iconProps}>
      <path d="M12 3l9.5 17h-19z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  ),
  clock: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  pill: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <path d="M8 12h8" />
    </svg>
  ),
}

interface Feature {
  title: string
  description: string
  to: string
  icon: keyof typeof icons
}

// 4 or 8 tiles: the grid is 4 columns on desktop, 2 on tablet, 1 on phones.
const features: Feature[] = [
  {
    title: 'Request configuration',
    description:
      'Test devices, max content rating, child and teen treatment, non-personalized ads.',
    to: '/docs/guides/request-configuration',
    icon: 'shield',
  },
  {
    title: 'Rewards and SSV',
    description: 'Reward callbacks and server-side verification options for both rewarded formats.',
    to: '/docs/guides/rewarded-ads',
    icon: 'user',
  },
  {
    title: 'Revenue events',
    description: 'onAdPaid reports value in micros, currency code and precision for every format.',
    to: '/docs/guides/revenue',
    icon: 'server',
  },
  {
    title: 'Expiry built in',
    description: 'expiresAt on every full-screen ad; show() throws once an ad is stale or used.',
    to: '/docs/guides/full-screen-ads',
    icon: 'refresh',
  },
  {
    title: 'Typed errors',
    description: 'AdmobError carries the SDK code and message, from load, show and banner events.',
    to: '/docs/guides/errors',
    icon: 'warning',
  },
  {
    title: 'Always ready',
    description:
      'AdPreloader keeps a full-screen ad loaded, replaces expired ones and retries with backoff.',
    to: '/docs/guides/preloading',
    icon: 'clock',
  },
  {
    title: 'App ID stays native',
    description: 'The SDK reads your AdMob app ID from Info.plist and AndroidManifest.xml.',
    to: '/docs/getting-started/native-setup',
    icon: 'lock',
  },
  {
    title: 'Google test units',
    description: 'Admob.testAdUnitId returns the sample ad unit for each format and platform.',
    to: '/docs/api/admob',
    icon: 'pill',
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Built for production</h2>
        <p className={styles.sectionSubtitle}>
          The details around the ads, handled in Swift and Kotlin and typed in TypeScript.
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{icons[feature.icon]}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Keep lines under ~80 characters: the code pane is ~640px wide on desktop.
const samples = [
  {
    id: 'quick',
    label: 'Quick start',
    code: `import { Admob, BannerAd, InterstitialAd } from 'nitro-ui-admob'

Admob.setRequestConfiguration({ maxAdContentRating: 'teen' })

const ad = await InterstitialAd.load(Admob.testAdUnitId('interstitial'))
ad.onAdDismissed = () => console.log('dismissed')
ad.show()

function Footer() {
  return <BannerAd adUnitId={Admob.testAdUnitId('banner')} />
}`,
  },
  {
    id: 'rewarded',
    label: 'Rewarded',
    code: `import { AdPreloader, Admob, RewardedAd } from 'nitro-ui-admob'

const rewarded = new AdPreloader(() =>
  RewardedAd.load(Admob.testAdUnitId('rewarded')),
)
rewarded.start()

function onWatchVideo() {
  const ad = rewarded.take()
  if (ad === undefined) return
  ad.setServerSideVerificationOptions({ userId: 'user-42' })
  ad.onUserEarnedReward = (reward) => grant(reward.amount, reward.type)
  ad.show()
}`,
  },
  {
    id: 'native',
    label: 'Native',
    code: `import { NativeAdView, NativeAsset, NativeMediaView } from 'nitro-ui-admob'

// const nativeAd = await NativeAd.load(Admob.testAdUnitId('native'))
<NativeAdView nativeAd={nativeAd}>
  <Text>Ad</Text>
  <NativeAsset asset="headline">
    <Text>{nativeAd.headline ?? ''}</Text>
  </NativeAsset>
  <NativeMediaView layout={{ aspectRatio: 16 / 9 }} />
  <NativeAsset asset="callToAction">
    <Text>{nativeAd.callToAction ?? ''}</Text>
  </NativeAsset>
</NativeAdView>`,
  },
  {
    id: 'errors',
    label: 'Errors',
    code: `try {
  const ad = await InterstitialAd.load(adUnitId)
  ad.onAdFailedToShow = (error) => console.warn(error.code, error.message)
  ad.show() // throws if already shown or expired
} catch (error) {
  // load rejects with "<code>: <message>" from the SDK
  console.warn(error)
}

<BannerAd
  adUnitId={adUnitId}
  onAdFailedToLoad={(error) => console.warn(error.code, error.message)}
/>`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>A small, typed API</h2>
          <p className={styles.sectionSubtitle}>
            Static loaders return typed ad objects. Assign callbacks, call show() once, and let the
            helpers handle expiry and retries.
          </p>
          <Link className={styles.buttonSecondary} to="/docs/guides/full-screen-ads">
            Read the guides
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="tsx">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

// Four countable facts (methods, error codes, platform minimums...). Count them from the source.
const stats = [
  { value: '6', label: 'Ad formats' },
  { value: '6', label: 'Banner sizes' },
  { value: '8', label: 'Banner events' },
  { value: 'iOS 16+', label: 'Swift Package minimum' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Ship your first ad</h2>
          <p className={styles.promoText}>
            Install the package, add your AdMob app ID to the native config, and show a test ad.
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Start the setup
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="AdMob for NitroUI apps" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
