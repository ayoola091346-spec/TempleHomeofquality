import type { SyntheticEvent } from 'react'
import { optimizeImage } from './cloudinary'

/** Neutral editorial placeholder used when an image 404s. */
export const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#18242E"/>
          <stop offset="100%" stop-color="#101820"/>
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#g)"/>
      <text x="400" y="520" text-anchor="middle" fill="#3F97E0"
        font-family="Helvetica, Arial, sans-serif" font-size="26"
        letter-spacing="12">TEMPLE</text>
    </svg>`,
  )

export const onImageError = (event: SyntheticEvent<HTMLImageElement>): void => {
  const node = event.currentTarget
  if (node.src !== FALLBACK_IMAGE) node.src = FALLBACK_IMAGE
}

/** Warm the browser cache for every catalog image, in the background. */
export function preloadImages(urls: string[]): Promise<void> {
  const unique = Array.from(
    new Set(
      urls
        .filter(Boolean)
        .map((src) => optimizeImage(src))
        .filter(Boolean),
    ),
  )

  return Promise.all(
    unique.map(
      (src) =>
        new Promise<void>((resolve) => {
          const image = new Image()
          image.onload = () => resolve()
          image.onerror = () => resolve()
          image.src = src
        }),
    ),
  ).then(() => undefined)
}
