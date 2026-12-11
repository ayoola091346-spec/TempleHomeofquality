/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BRAND_NAME?: string
  readonly VITE_BRAND_TAGLINE?: string
  readonly VITE_SELLER_WHATSAPP_NUMBER?: string
  readonly VITE_GOOGLE_APPS_SCRIPT_URL?: string
  readonly VITE_CLOUDINARY_CLOUD_NAME?: string
  readonly VITE_CLOUDINARY_UPLOAD_PRESET?: string
  readonly VITE_DEVELOPER_NAME?: string
  readonly VITE_DEVELOPER_ROLE?: string
  readonly VITE_DEVELOPER_BIO?: string
  readonly VITE_DEVELOPER_WHATSAPP?: string
  readonly VITE_DEVELOPER_EMAIL?: string
  readonly VITE_DEVELOPER_GITHUB?: string
  readonly VITE_DEVELOPER_FACEBOOK?: string
  readonly VITE_DEVELOPER_INSTAGRAM?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
