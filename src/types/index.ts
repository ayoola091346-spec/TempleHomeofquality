/**
 * Temple Home of Quality Sneakers — shared domain types.
 * These mirror the columns written to the Google Sheet backend.
 */

/** EU sneaker sizes available in the demo catalogue. */
export const SIZES = [
  '38',
  '39',
  '40',
  '41',
  '42',
  '43',
  '44',
  '45',
  '46',
] as const
export type Size = (typeof SIZES)[number]

export interface Product {
  /** Sheet row identifier, e.g. "TMP-1701234567890" */
  id: string
  name: string
  /** Price in Naira (integer) */
  price: number
  category: string
  description: string
  /** Primary Cloudinary / CDN image */
  imageUrl: string
  /** Optional hover / detail image */
  secondaryImageUrl?: string
  /** Full ordered gallery — primary first. Older rows may omit this. */
  images?: string[]
  sizes: Size[]
  inStock: boolean
  featured: boolean
}

export interface CartItem {
  product: Product
  size: Size
  quantity: number
}

export interface DeliveryDetails {
  name: string
  location: string
  address: string
}

/** Product payload sent to the Apps Script `addProduct` action */
export type NewProductPayload = Omit<Product, 'id'>

export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
}

export interface SheetProductRow extends Record<string, unknown> {
  id: string
  name: string
  price: number | string
  category: string
  description: string
  imageUrl: string
  secondaryImageUrl?: string
  sizes: string
  inStock: boolean | string
  featured: boolean | string
}
