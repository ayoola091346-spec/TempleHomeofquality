/**
 * ════════════════════════════════════════════════════════════════
 *  TEMPLE HOME OF QUALITY SNEAKERS — single source of truth
 * ════════════════════════════════════════════════════════════════
 *  Every editable value lives here and is read from `.env`.
 *  Nothing in this file is a secret in the security sense: Vite
 *  inlines VITE_* variables into the public bundle at build time.
 *
 *  The owner password is deliberately NOT part of this file. It is
 *  stored only in Apps Script (apps-script/Code.gs → CONFIG.PASSWORD)
 *  and checked there over HTTPS, so the browser never receives it.
 * ════════════════════════════════════════════════════════════════
 */

const env = import.meta.env

/** Trim whitespace and any stray quotes pasted around a URL. */
const clean = (value: string | undefined): string =>
  (value ?? '').trim().replace(/^["'`]|["'`]$/g, '').trim()

/* ── Brand ─────────────────────────────────────────────────────── */

const BRAND_NAME = clean(env.VITE_BRAND_NAME) || 'Temple Home of Quality Sneakers'
const BRAND_MARK = 'Temple'
const BRAND_TAGLINE = clean(env.VITE_BRAND_TAGLINE) || 'Where Style Meets Power'

const BRAND_DESCRIPTION =
  'Get your quality sneakers from Temple, where fashion meets style.'

const LOCATION = 'Epe, Lagos, Nigeria'

/* ── Commerce ──────────────────────────────────────────────────── */

/** WhatsApp number that receives orders. Digits only, intl format. */
const SELLER_WHATSAPP_NUMBER = (
  clean(env.VITE_SELLER_WHATSAPP_NUMBER) || '2347042960879'
).replace(/[^\d]/g, '')

/** Apps Script Web App URL. Empty string ⇒ built-in demo catalog. */
const GOOGLE_APPS_SCRIPT_URL = clean(env.VITE_GOOGLE_APPS_SCRIPT_URL)

/* ── Media ─────────────────────────────────────────────────────── */

const CLOUDINARY_CLOUD_NAME = clean(env.VITE_CLOUDINARY_CLOUD_NAME)
const CLOUDINARY_UPLOAD_PRESET = clean(env.VITE_CLOUDINARY_UPLOAD_PRESET)

/* ── Credits ───────────────────────────────────────────────────── */

const DEVELOPER_WHATSAPP_NUMBER = clean(env.VITE_DEVELOPER_WHATSAPP).replace(
  /[^\d]/g,
  '',
)

export const STORE_CONFIG = {
  BRAND_NAME,
  BRAND_MARK,
  BRAND_TAGLINE,
  BRAND_DESCRIPTION,
  LOCATION,

  SELLER_WHATSAPP_NUMBER,
  GOOGLE_APPS_SCRIPT_URL,

  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_UPLOAD_PRESET,

  DEVELOPER_INFO: {
    name: clean(env.VITE_DEVELOPER_NAME) || 'Prince Dev Agency',
    role: clean(env.VITE_DEVELOPER_ROLE) || 'Web design & development',
    bio:
      clean(env.VITE_DEVELOPER_BIO) ||
      'We design and build digital storefronts that help growing brands sell with confidence.',
    whatsapp: DEVELOPER_WHATSAPP_NUMBER
      ? `https://wa.me/${DEVELOPER_WHATSAPP_NUMBER}`
      : '',
    email: clean(env.VITE_DEVELOPER_EMAIL),
    github: clean(env.VITE_DEVELOPER_GITHUB),
    facebook: clean(env.VITE_DEVELOPER_FACEBOOK),
    instagram: clean(env.VITE_DEVELOPER_INSTAGRAM),
  },
} as const

/** True when the Apps Script backend is wired up. */
export const IS_BACKEND_LIVE = GOOGLE_APPS_SCRIPT_URL.length > 0

/** True when /admin can upload images straight to Cloudinary. */
export const IS_CLOUDINARY_READY =
  CLOUDINARY_CLOUD_NAME.length > 0 && CLOUDINARY_UPLOAD_PRESET.length > 0

/** wa.me link for the shop's order line. */
export const SELLER_WHATSAPP_LINK = SELLER_WHATSAPP_NUMBER
  ? `https://wa.me/${SELLER_WHATSAPP_NUMBER}`
  : ''
