import type { Product } from '../types'

/**
 * Demonstration sneaker catalogue for the Temple sales demo.
 *
 * These are sample products and sample prices, not confirmed client
 * inventory. They are used when no Apps Script URL is set, or when the
 * sheet is unreachable so the storefront never shows a blank page.
 * Images live in /public/images/sneakers so the demo owns its assets.
 */

const img = (file: string) => `/images/sneakers/${file}.jpg`

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'TMP-001',
    name: 'Court Icon Low',
    price: 58000,
    category: 'Classic Low-Top',
    description:
      'A clean white leather court silhouette with an electric blue heel tab. Padded collar, perforated toe box and a low-profile rubber outsole that works with denim, chinos or shorts.',
    imageUrl: img('court-icon'),
    images: [img('court-icon')],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: true,
  },
  {
    id: 'TMP-002',
    name: 'Apex Volta Runner',
    price: 64500,
    category: 'Running',
    description:
      'Breathable knit mesh upper over a cushioned foam midsole, finished with an electric blue speed stripe. Built for daily runs and long walks on Lagos roads.',
    imageUrl: img('apex-volta'),
    images: [img('apex-volta')],
    sizes: ['40', '41', '42', '43', '44', '45', '46'],
    inStock: true,
    featured: true,
  },
  {
    id: 'TMP-003',
    name: 'Eclipse Canvas High',
    price: 72000,
    category: 'High-Top',
    description:
      'A black canvas high-top with a vulcanised white sole and a sharp blue side stripe. High ankle support with a soft lining for all-day wear.',
    imageUrl: img('eclipse-high'),
    images: [img('eclipse-high')],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    inStock: true,
    featured: true,
  },
  {
    id: 'TMP-004',
    name: 'Lagos Street Low',
    price: 45500,
    category: 'Casual',
    description:
      'Sand suede uppers with a gum rubber sole and tonal laces. A relaxed everyday shape that pairs easily with streetwear or casual tailoring.',
    imageUrl: img('lagos-street-low'),
    images: [img('lagos-street-low')],
    sizes: ['39', '40', '41', '42', '43', '44'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-005',
    name: 'Court Legacy Mono',
    price: 52000,
    category: 'Classic Low-Top',
    description:
      'An all-white minimalist court sneaker with tonal stitching and a slim cupsole. Quiet, versatile and easy to keep clean.',
    imageUrl: img('court-legacy-mono'),
    images: [img('court-legacy-mono')],
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: true,
  },
  {
    id: 'TMP-006',
    name: 'Kanu Trail Runner',
    price: 69000,
    category: 'Running',
    description:
      'Olive ripstop and mesh uppers on a lugged outsole for grip on uneven ground. Reinforced toe cap and a locked-in lacing system.',
    imageUrl: img('kanu-trail'),
    images: [img('kanu-trail')],
    sizes: ['40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-007',
    name: 'Skyline Pro High',
    price: 78500,
    category: 'Basketball',
    description:
      'White leather panels with deep navy overlays, a padded ankle collar and a translucent court sole. Made for the hardwood and the walk after.',
    imageUrl: img('skyline-pro'),
    images: [img('skyline-pro')],
    sizes: ['41', '42', '43', '44', '45', '46'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-008',
    name: 'Hoop Classic Mid',
    price: 74000,
    category: 'Basketball',
    description:
      'Black nubuck with electric blue accents and a visible cushioning unit in the heel. A mid-cut hoops shape with strong sideline presence.',
    imageUrl: img('hoop-classic'),
    images: [img('hoop-classic')],
    sizes: ['40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-009',
    name: 'Mono Runner Lite',
    price: 55000,
    category: 'Running',
    description:
      'A lightweight cobalt and white knit runner with a slim foam sole. Breathable, flexible and built for warm-weather mileage.',
    imageUrl: img('mono-runner-lite'),
    images: [img('mono-runner-lite')],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-010',
    name: 'Everyday Knit Slip-On',
    price: 39500,
    category: 'Casual',
    description:
      'A laceless stretch-knit slip-on in soft grey with a white rubber sole. The quick pair you reach for on busy mornings.',
    imageUrl: img('everyday-slip'),
    images: [img('everyday-slip')],
    sizes: ['39', '40', '41', '42', '43', '44'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-011',
    name: "Retro Bowl '82",
    price: 61000,
    category: 'Lifestyle',
    description:
      'Maroon and cream suede with a tan gum sole and vintage flat laces. A retro terrace shape with a modern, comfortable footbed.',
    imageUrl: img('retro-bowl'),
    images: [img('retro-bowl')],
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: true,
  },
  {
    id: 'TMP-012',
    name: 'Halo Chunky Trainer',
    price: 66500,
    category: 'Lifestyle',
    description:
      'A sculpted cream dad shoe with layered mesh and leather panels over a thick shock-absorbing sole. Statement proportions, everyday comfort.',
    imageUrl: img('halo-chunky'),
    images: [img('halo-chunky')],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-013',
    name: 'Studio Canvas Low',
    price: 36500,
    category: 'Casual',
    description:
      'Black canvas low-tops on a white vulcanised sole. Simple, durable and endlessly wearable — the easiest pair in the rotation.',
    imageUrl: img('studio-canvas'),
    images: [img('studio-canvas')],
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: false,
  },
  {
    id: 'TMP-014',
    name: 'Altitude Blue High',
    price: 74500,
    category: 'High-Top',
    description:
      'Electric blue leather high-tops with a crisp white sole and matching laces. A confident colourway built to lead an outfit.',
    imageUrl: img('altitude-high'),
    images: [img('altitude-high')],
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    inStock: true,
    featured: false,
  },
]

/** Categories present in the demo catalog, used when the sheet is empty. */
export const MOCK_CATEGORIES: string[] = [
  'Classic Low-Top',
  'Running',
  'High-Top',
  'Casual',
  'Basketball',
  'Lifestyle',
]
