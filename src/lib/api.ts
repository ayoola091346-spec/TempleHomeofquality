import { IS_BACKEND_LIVE, STORE_CONFIG } from '../config/storeConfig'
import { MOCK_PRODUCTS } from '../data/mockProducts'
import type { ApiResponse, NewProductPayload, Product, Size } from '../types'
import { SIZES } from '../types'

const REQUEST_TIMEOUT_MS = 15000

export type CatalogSource = 'live' | 'mock'

export interface CatalogResult {
  products: Product[]
  source: CatalogSource
}

interface ProductResponse extends ApiResponse {
  product?: unknown
}

/* ── transport ─────────────────────────────────────────────────── */

async function request(url: string, init?: RequestInit): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Apps Script answers with JSON, but a mis-deployed script returns an
 * HTML sign-in page — parse defensively and surface that as null.
 */
async function readJson<T>(response: Response): Promise<T | null> {
  const text = await response.text()
  try {
    return JSON.parse(text) as T
  } catch {
    return null
  }
}

/* ── normalisation ─────────────────────────────────────────────── */

function toBool(value: unknown): boolean {
  if (typeof value === 'boolean') return value
  if (typeof value === 'number') return value !== 0
  return String(value ?? '').trim().toLowerCase() === 'true'
}

/**
 * Read the `images` gallery written by the backend. It is stored as a
 * JSON array in one cell (a comma would clash with Cloudinary URLs).
 * Legacy rows only have imageUrl + secondaryImageUrl.
 */
function readImageList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((src) => String(src))
  const text = String(value ?? '').trim()
  if (!text) return []
  if (text.startsWith('[')) {
    try {
      const parsed = JSON.parse(text)
      if (Array.isArray(parsed)) return parsed.map((src) => String(src))
    } catch {
      /* fall through to line-separated URLs */
    }
  }
  return text.split(/\r?\n/)
}

function uniqueImages(candidates: unknown[]): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  for (const candidate of candidates) {
    const src = String(candidate ?? '').trim()
    if (!src || seen.has(src)) continue
    seen.add(src)
    result.push(src)
  }
  return result
}

export function normalizeProduct(raw: unknown): Product | null {
  if (!raw || typeof raw !== 'object') return null
  const row = raw as Record<string, unknown>

  const id = String(row.id ?? '').trim()
  const name = String(row.name ?? '').trim()
  if (!id || !name) return null

  const sizesRaw = Array.isArray(row.sizes)
    ? row.sizes
    : String(row.sizes ?? '').split(',')

  const sizes = sizesRaw
    .map((size) => String(size).trim().toUpperCase())
    .filter((size): size is Size =>
      (SIZES as readonly string[]).includes(size),
    )

  const images = uniqueImages([
    row.imageUrl,
    row.secondaryImageUrl,
    ...readImageList(row.images),
  ])

  return {
    id,
    name,
    price: Number(row.price) || 0,
    category: String(row.category ?? '').trim() || 'Uncategorised',
    description: String(row.description ?? '').trim(),
    imageUrl: images[0] ?? '',
    secondaryImageUrl: images[1],
    images,
    sizes: sizes.length ? sizes : [...SIZES],
    inStock: toBool(row.inStock),
    featured: toBool(row.featured),
  }
}

/* ── catalog ───────────────────────────────────────────────────── */

export async function fetchProducts(): Promise<CatalogResult> {
  if (!IS_BACKEND_LIVE) {
    return { products: MOCK_PRODUCTS, source: 'mock' }
  }

  try {
    const response = await request(
      `${STORE_CONFIG.GOOGLE_APPS_SCRIPT_URL}?action=getProducts`,
      { cache: 'no-store' },
    )
    const payload = await readJson<{ success?: boolean; products?: unknown[] }>(
      response,
    )

    if (!response.ok || !payload) throw new Error('Malformed catalog response')

    const products = (payload.products ?? [])
      .map(normalizeProduct)
      .filter((product): product is Product => product !== null)

    // A live sheet that is empty means the owner has not published
    // yet — never substitute unrelated demo sneakers for real products.
    return { products, source: 'live' }
  } catch (error) {
    console.warn('[temple] catalog fetch failed:', error)
    return { products: [], source: 'live' }
  }
}

/* ── owner actions ─────────────────────────────────────────────── */

async function postAction<T>(payload: Record<string, unknown>): Promise<ApiResponse<T>> {
  if (!IS_BACKEND_LIVE) {
    return { success: false, message: 'No backend connected.' }
  }

  try {
    const response = await request(STORE_CONFIG.GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      // text/plain keeps this a "simple request" — Apps Script cannot
      // answer the CORS preflight that application/json would trigger.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
    })

    const data = await readJson<ApiResponse<T>>(response)
    if (!data) {
      return {
        success: false,
        message:
          'The backend returned an unexpected page. Check that the Web App is deployed with access "Anyone".',
      }
    }
    return data
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Network request failed.',
    }
  }
}

export async function verifyOwnerPassword(
  password: string,
): Promise<ApiResponse> {
  return postAction({ action: 'verify', password })
}

export async function createProduct(
  password: string,
  product: NewProductPayload,
): Promise<ApiResponse<Product>> {
  const result = await postAction<Product>({
    action: 'addProduct',
    password,
    product,
  })

  const created = normalizeProduct(
    (result as ProductResponse).product ?? result.data,
  )

  return { ...result, data: created ?? undefined }
}

export async function setProductStock(
  password: string,
  id: string,
  inStock: boolean,
): Promise<ApiResponse<Product>> {
  const result = await postAction<Product>({
    action: 'toggleStock',
    password,
    id,
    inStock,
  })

  const updated = normalizeProduct(
    (result as ProductResponse).product ?? result.data,
  )

  return { ...result, data: updated ?? undefined }
}
