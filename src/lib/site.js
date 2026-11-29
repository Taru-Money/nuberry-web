// One place for brand, company and endpoint facts used across the site.
// Change a value here, not in a page.

export const SITE_URL = 'https://nuberry.in'
export const BRAND = 'Nuberry'
export const TAGLINE = 'Paisa bhi. Samajh bhi.'

export const COMPANY = {
  legalName: 'NextGenOS Financial Services Private Limited',
  arn: '367667',
  cin: 'U66190MH2026PTC472911',
  address: 'Malad West, Mumbai 400064, Maharashtra',
  shortAddress: 'Malad West, Mumbai 400064',
}

// Public contact inbox shown in the footer and on the editorial policy.
// The privacy policy's grievance contact uses the same inbox.
export const CONTACT_EMAIL = 'akshay@nuberry.in'

// Waitlist API (the existing Render backend). Its CORS allow-list must
// include https://nuberry.in and https://www.nuberry.in, or every form fails.
export const BACKEND_URL = import.meta.env.PUBLIC_BACKEND_URL || 'https://taru-mvp-dr4o.onrender.com'

export const FOUNDER = {
  name: 'Akshay Kumar',
  role: 'Founder & CEO',
  linkedin: 'https://www.linkedin.com/in/akshaykumar91/',
  orcid: 'https://orcid.org/0009-0000-3364-7343',
  photo: '/brand/akshay-kumar.jpg',
  // Author page. Every article is written by the founder, so this is the byline.
  path: '/author/akshay-kumar/',
  // Past employers shown on the author page and in Person schema. Keep to
  // what is on his LinkedIn.
  experience: ['HDFC', 'IndusInd', 'InCred', 'Tyke'],
}

// Stable JSON-LD ids, so every page points at the same entities.
export const ORG_ID = `${SITE_URL}/#organization`
export const PERSON_ID = `${SITE_URL}${FOUNDER.path}#person`

export const EDITORIAL_POLICY_PATH = '/editorial-policy/'

// AMFI's distributor search. Visitors enter ARN 367667 to see our registration.
export const AMFI_REGISTRATION_URL = 'https://www.amfiindia.com/locate-distributor'
// Disclosures page removed 6 Nov 2026 for a rewrite. Set to '/disclosures/'
// again when src/pages/disclosures.astro is back; About links to it when set.
export const DISCLOSURES_URL = null
export const GRIEVANCE_PATH = '/grievance/'
export const SEBI_SCORES_URL = 'https://scores.sebi.gov.in/'
export const SMART_ODR_URL = 'https://smartodr.in/'
export const SOCIAL_LINKS = [
  { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/nuberry.in' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/nuberry-in' },
  { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/nuberry.in' },
]
export const ORG_PROFILES = [
  'https://www.crunchbase.com/organization/nuberry-4525',
  'https://maps.google.com/?cid=16643146653906727640', // Google Business Profile
]
// Ads and pixel IDs carried over from taru.money. They only load on the
// production host, so previews and local builds never fire events.
export const ANALYTICS = {
  // Off until launch (decided 29 Nov 2026): no GA4, Google Ads or Meta pixel loads anywhere.
  // Set to true to turn all three back on; the IDs below are kept for that.
  enabled: false,
  productionHosts: ['nuberry.in', 'www.nuberry.in'],
  googleAdsId: 'AW-18172166013',
  googleAdsLeadConversion: 'AW-18172166013/aC8FCKyqn7YcEP3-lNlD',
  metaPixelId: '3145039679024176',
  // GA4 web stream for nuberry.in, e.g. 'G-ABC123XYZ'. Null skips GA4 entirely.
  ga4Id: 'G-T88DBB4RPH',
}

export const RISK_DISCLAIMER =
  'Mutual fund investments are subject to market risks. Read all scheme related documents carefully.'
