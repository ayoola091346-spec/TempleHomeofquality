import { STORE_CONFIG } from '../config/storeConfig'
import type { CartItem, Size } from '../types'
import { formatNaira } from './format'

export interface OrderLine {
  name: string
  size?: Size | string
  quantity: number
  price: number
}

export interface OrderDraft {
  orderId: string
  customerName: string
  location: string
  address?: string
  lines: OrderLine[]
  total: number
}

/** ORD-AB12 — short, unambiguous, no 0/O/1/I confusion. */
export function generateOrderId(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let suffix = ''
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `ORD-${suffix}`
}

export function cartToOrderLines(items: CartItem[]): OrderLine[] {
  return items.map((item) => ({
    name: item.product.name,
    size: item.size,
    quantity: item.quantity,
    price: item.product.price,
  }))
}

export const orderTotal = (lines: OrderLine[]): number =>
  lines.reduce((sum, line) => sum + line.price * line.quantity, 0)

/** `2x Court Icon Low (42)` */
export const lineLabel = (line: OrderLine): string =>
  `${line.quantity}x ${line.name}${line.size ? ` (EU ${line.size})` : ''}`

/**
 * Owner-facing receipt link. Lives inside the WhatsApp message so the
 * seller can tap it after payment and produce an official receipt.
 */
export function buildReceiptUrl(draft: OrderDraft): string {
  const params = new URLSearchParams()
  params.set('order', draft.orderId)
  params.set('name', draft.customerName)
  params.set('items', draft.lines.map(lineLabel).join('; '))
  params.set('total', String(draft.total))
  const origin =
    typeof window !== 'undefined' ? window.location.origin : ''
  return `${origin}/receipt?${params.toString()}`
}

/** Human-readable WhatsApp order message. */
export function buildOrderMessage(draft: OrderDraft): string {
  const receipt = buildReceiptUrl(draft)
  const lines = draft.lines
    .map((line) => `• ${lineLabel(line)} — ${formatNaira(line.price * line.quantity)}`)
    .join('\n')

  return [
    `${STORE_CONFIG.BRAND_NAME} — NEW ORDER`,
    `Ref: ${draft.orderId}`,
    '',
    `Customer: ${draft.customerName}`,
    `Delivery: ${draft.location}`,
    draft.address ? `Address / Note: ${draft.address}` : '',
    '',
    'ITEMS',
    lines,
    '',
    `TOTAL: ${formatNaira(draft.total)}`,
    '',
    `Receipt: ${receipt}`,
  ]
    .filter((line) => line !== '')
    .join('\n')
}

/**
 * Product-specific enquiry. Always carries the product name so the shop
 * knows exactly which pair the customer tapped.
 */
export function buildProductEnquiry(
  productName: string,
  size?: Size | string,
): string {
  const sizeNote = size ? ` in size ${size}` : ''
  return [
    `Hello ${STORE_CONFIG.BRAND_NAME},`,
    `I'm interested in purchasing the ${productName}${sizeNote}. Please provide more information.`,
  ].join('\n\n')
}

export function whatsAppLink(message: string): string {
  return `https://wa.me/${STORE_CONFIG.SELLER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/** Open the seller's chat with the message pre-filled. */
export function openWhatsApp(message: string): void {
  const link = whatsAppLink(message)
  if (!link.startsWith('https://wa.me/')) return
  window.open(link, '_blank', 'noopener,noreferrer')
}
