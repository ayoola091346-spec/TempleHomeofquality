import type { Product } from '../types'

/**
 * Every image for a product, primary first, without duplicates.
 * `imageUrl` and `secondaryImageUrl` are kept for older sheet rows;
 * `images` is the full ordered gallery written by newer uploads.
 */
export function productImages(product: Product): string[] {
  const candidates = [
    product.imageUrl,
    product.secondaryImageUrl,
    ...(product.images ?? []),
  ]

  const seen = new Set<string>()
  const result: string[] = []

  for (const candidate of candidates) {
    const src = (candidate ?? '').trim()
    if (!src || seen.has(src)) continue
    seen.add(src)
    result.push(src)
  }

  return result
}
