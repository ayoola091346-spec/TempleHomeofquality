import { IS_CLOUDINARY_READY, STORE_CONFIG } from '../config/storeConfig'

/**
 * Inject delivery transformations into a Cloudinary URL so mobile
 * shoppers get an auto-formatted, auto-compressed, correctly sized file.
 * Non-Cloudinary URLs are returned untouched.
 */
export function optimizeImage(url: string, width = 900): string {
  if (!url) return ''
  if (!url.includes('res.cloudinary.com')) return url
  if (/\/upload\/(?:[^/]*\/)?(?:f_auto|q_auto|w_\d+)/.test(url)) return url
  return url.replace(
    '/upload/',
    `/upload/f_auto,q_auto,c_limit,w_${width},dpr_auto/`,
  )
}

export interface UploadResult {
  url: string
}

/**
 * Unsigned upload straight from the browser to Cloudinary.
 * Requires CLOUDINARY_CLOUD_NAME + an *unsigned* upload preset.
 */
export async function uploadImage(file: File): Promise<string> {
  if (!IS_CLOUDINARY_READY) {
    throw new Error(
      'Cloudinary is not configured. Add the cloud name and unsigned preset to .env.',
    )
  }

  const body = new FormData()
  body.append('file', file)
  body.append('upload_preset', STORE_CONFIG.CLOUDINARY_UPLOAD_PRESET)

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${STORE_CONFIG.CLOUDINARY_CLOUD_NAME}/image/upload`,
    { method: 'POST', body },
  )

  const payload = (await response.json().catch(() => null)) as {
    secure_url?: string
    error?: { message?: string }
  } | null

  if (!response.ok || !payload?.secure_url) {
    throw new Error(payload?.error?.message ?? 'Image upload failed')
  }

  return optimizeImage(payload.secure_url, 1400)
}
