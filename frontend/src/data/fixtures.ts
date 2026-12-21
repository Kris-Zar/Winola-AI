import type { AssetKey } from './assets'

export interface MetricItem {
  id: string
  label: string
  value: string
  delta: string
}

export interface CreativeProject {
  id: string
  title: string
  format: 'Video' | 'Image'
  formatLabel: 'Video Ad' | 'Banner / Image'
  durationOrRatio: string
  aspectMeta: string
  date: string
  asset: AssetKey
  alt: string
  objectPosition?: string
  reach: string
  clicks: string
  engagement: string
}

export interface TrendPoint {
  date: string
  videoRate: number
  imageRate: number
}

export const WORKSPACE_PROFILE = {
  userName: 'Kavya Nair',
  avatarInitial: 'K',
  workspaceName: 'Winola Studio',
  role: 'Creative Lead',
  timezone: 'Asia/Kolkata',
  currency: 'INR',
  planName: 'Studio Starter',
  planNote: '24 of 40 monthly renders used',
} as const

export const SHARED_METRICS: readonly MetricItem[] = [
  {
    id: 'reach',
    label: 'Campaign reach',
    value: '128.4K',
    delta: '+12%',
  },
  {
    id: 'engagement',
    label: 'Engagement rate',
    value: '6.8%',
    delta: '+2.1%',
  },
  {
    id: 'clicks',
    label: 'Ad clicks',
    value: '4.9K',
    delta: '+18%',
  },
] as const

export const CREATIVE_PROJECTS: readonly CreativeProject[] = [
  {
    id: 'fragrance-v2',
    title: 'Fragrance Ad v2',
    format: 'Video',
    formatLabel: 'Video Ad',
    durationOrRatio: '15s',
    aspectMeta: '16:9',
    date: '18 Dec',
    asset: 'amberPerfume',
    alt: 'Amber glass perfume bottle with matte dark cap on warm limestone in afternoon sunlight',
    reach: '42.8K',
    clicks: '1.8K',
    engagement: '7.8%',
  },
  {
    id: 'sneaker-banner',
    title: 'Sneaker Banner',
    format: 'Image',
    formatLabel: 'Banner / Image',
    durationOrRatio: '1:1',
    aspectMeta: '1:1',
    date: '15 Dec',
    asset: 'creamSneaker',
    alt: 'Cream leather low-top sneaker with muted olive accent resting on warm limestone',
    reach: '31.2K',
    clicks: '1.1K',
    engagement: '6.1%',
  },
  {
    id: 'pure-sound',
    title: 'Pure Sound',
    format: 'Video',
    formatLabel: 'Video Ad',
    durationOrRatio: '15s',
    aspectMeta: '9:16',
    date: '12 Dec',
    asset: 'heroHeadphones',
    objectPosition: '76% center',
    alt: 'Ivory matte wireless over-ear headphones resting on sculpted limestone in golden morning light',
    reach: '26.4K',
    clicks: '1.2K',
    engagement: '7.5%',
  },
  {
    id: 'natural-skincare',
    title: 'Natural Skincare',
    format: 'Image',
    formatLabel: 'Banner / Image',
    durationOrRatio: '4:5',
    aspectMeta: '4:5',
    date: '09 Dec',
    asset: 'skincareJar',
    alt: 'Matte cream skincare jar on limestone ledge framed by fresh olive branches',
    reach: '15.6K',
    clicks: '520',
    engagement: '5.9%',
  },
  {
    id: 'cafe-campaign',
    title: 'Café Campaign',
    format: 'Image',
    formatLabel: 'Banner / Image',
    durationOrRatio: '4:5',
    aspectMeta: '4:5',
    date: '05 Dec',
    asset: 'icedCoffee',
    alt: 'Ribbed glass of iced coffee latte on warm limestone pedestal with olive shadow',
    reach: '12.4K',
    clicks: '280',
    engagement: '6.0%',
  },
  {
    id: 'headphone-study',
    title: 'Headphone Study',
    format: 'Video',
    formatLabel: 'Video Ad',
    durationOrRatio: '20s',
    aspectMeta: '16:9',
    date: '02 Dec',
    asset: 'darkHeadphones',
    alt: 'Matte charcoal over-ear headphones on dark-toned limestone rock in directional afternoon light',
    reach: '18.9K',
    clicks: '740',
    engagement: '7.4%',
  },
] as const

export const DASHBOARD_DATA = {
  eyebrow: 'WELCOME BACK',
  heroBody:
    'Turn your ideas into high-performing ads and discover what works for your audience.',
  primaryCta: 'Create ad',
  heroCaptionTitle: 'AI Creative Studio',
  heroCaptionBody: 'Generate video ads, banners and campaign creatives.',
  heroImageAlt:
    'Ivory over-ear wireless headphones on warm limestone with dappled olive shadows',
  insightTitle: 'AI Insight',
  insightBody:
    'Your video ads are getting ~27% higher engagement than banners for this audience.',
  nextStepLabel: 'Next step',
  nextStepBody: 'Generate 2–3 new video variants for your top product.',
  recentProjectsIds: ['fragrance-v2', 'sneaker-banner'] as const,
} as const

export const CREATE_VIDEO_DATA = {
  eyebrow: 'CREATIVE STUDIO',
  title: 'Create an ad',
  subtitle: 'Set your campaign brief and preview a 9:16 vertical reel before rendering.',
  campaign: 'Pure Sound',
  objective: 'Awareness',
  audience: 'Commuters',
  productName: 'Ivory ANC Headphones',
  productSub: 'Limestone Studio Still · PNG',
  productAsset: 'heroHeadphones' as AssetKey,
  brief: 'Show a quiet moment on a busy morning',
  style: 'Warm editorial',
  placement: 'Instagram Reels',
  ratio: '9:16',
  duration: '15s',
  submitLabel: 'Generate video',
  posterHeadline: 'Find your quiet.',
  posterSub: 'Pure Sound · 0:15 Reel',
  storyboard: [
    {
      frame: '01 · 0–4s',
      caption: 'Morning light across limestone',
      asset: 'heroHeadphones' as AssetKey,
      objectPosition: '12% 40%',
      transform: 'scale(1.65)',
      transformOrigin: '16% 38%',
    },
    {
      frame: '02 · 4–10s',
      caption: 'Matte ivory earcup silhouette',
      asset: 'pureSoundVertical' as AssetKey,
      objectPosition: '50% 42%',
      transform: 'scale(1.45)',
      transformOrigin: '52% 44%',
    },
    {
      frame: '03 · 10–15s',
      caption: 'Quiet title lockup · Pure Sound',
      asset: 'heroHeadphones' as AssetKey,
      objectPosition: '76% 52%',
      transform: 'scale(1.0)',
      transformOrigin: 'center center',
    },
  ],
} as const

export const CREATE_BANNER_DATA = {
  eyebrow: 'CREATIVE STUDIO',
  title: 'Create an ad',
  subtitle: 'Compose a high-craft feed banner with balanced editorial typography and safe margins.',
  campaign: 'Natural Skincare',
  placement: 'Instagram Feed',
  ratio: '4:5',
  headline: 'A softer morning.',
  subheadline: 'Botanical barrier cream in sun-warmed stone.',
  ctaLabel: 'Shop now',
  productName: 'Botanical Day Cream 50g',
  productSub: 'Olive Grove Still · 4:5 Master',
  productAsset: 'skincareJar' as AssetKey,
  swatches: [
    { name: 'Limestone Cream', hex: '#F4EDE4' },
    { name: 'Muted Olive', hex: '#46532F' },
  ],
  submitLabel: 'Generate banner',
  alternateCrops: [
    { label: '1:1 Feed Square', ratio: '1:1', note: 'Safe margins verified' },
    { label: '9:16 Story', ratio: '9:16', note: 'Upper title zone' },
    { label: '1.91:1 Link Card', ratio: '1.91:1', note: 'Wide horizon crop' },
  ],
} as const

export const INSIGHTS_DATA = {
  eyebrow: 'PERFORMANCE OVERVIEW',
  title: 'Campaign insights',
  sampleLabel: 'Sample data',
  windowLabel: 'Last 30 days',
  platforms: ['All platforms', 'Instagram', 'Facebook'] as const,
  chartTitle: 'Engagement rate by format',
  chartSubtitle: 'Daily engagement across equal-impression test cohorts (22 Nov – 21 Dec)',
  videoAvg: '7.6%',
  imageAvg: '6.0%',
  overallAvg: '6.8%',
  relativeLift: '~27% higher engagement',
  insightHeadline: 'Video creatives deliver 7.6% engagement vs. 6.0% for static banners.',
  insightDetail:
    'Across equal sample impressions over the last 30 days, vertical video openings held viewer attention longer, lifting blended engagement to 6.8% (~27% relative lift for video).',
  nextStepText: 'Test two new video openings for Pure Sound',
  nextStepCta: 'Create video',
  trendPoints: [
    { date: '22 Nov', videoRate: 6.9, imageRate: 5.7 },
    { date: '27 Nov', videoRate: 7.2, imageRate: 5.9 },
    { date: '02 Dec', videoRate: 7.1, imageRate: 5.8 },
    { date: '07 Dec', videoRate: 7.6, imageRate: 6.1 },
    { date: '12 Dec', videoRate: 7.9, imageRate: 6.0 },
    { date: '17 Dec', videoRate: 7.8, imageRate: 6.2 },
    { date: '21 Dec', videoRate: 8.1, imageRate: 6.3 },
  ] as readonly TrendPoint[],
  topCreativeIds: ['fragrance-v2', 'pure-sound', 'sneaker-banner', 'natural-skincare'] as const,
} as const

export const LIBRARY_DATA = {
  eyebrow: 'ASSET ARCHIVE',
  title: 'Creative library',
  searchPlaceholder: 'Search campaigns or formats',
  filters: ['All', 'Videos', 'Images'] as const,
  sortLabel: 'Newest first',
  countLabel: '6 creatives',
} as const

export const SETTINGS_DATA = {
  eyebrow: 'STUDIO CONFIGURATION',
  title: 'Workspace settings',
  subtitle: 'Sample brand identity, regional defaults and inactive channel placeholders.',
  brandSwatches: [
    { name: 'Warm Canvas', hex: '#F8F2EA' },
    { name: 'Studio Rail', hex: '#F4EDE4' },
    { name: 'Terracotta Rust', hex: '#9A4526' },
    { name: 'Olive Ink', hex: '#46532F' },
  ],
  channels: [
    {
      name: 'Instagram',
      detail: 'Reels & Feed ad account',
      status: 'Not connected',
    },
    {
      name: 'Facebook',
      detail: 'Meta Business Suite page',
      status: 'Not connected',
    },
  ],
  defaults: [
    { label: 'Default video length', value: '15 seconds · 9:16 Reels' },
    { label: 'Default banner ratio', value: '4:5 Feed · Safe margins on' },
    { label: 'Visual direction', value: 'Warm editorial · Directional daylight' },
    { label: 'Metric attribution', value: 'Sample creative cohort (descriptive)' },
  ],
} as const
