import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ImagePlus, Loader2, Plus, Upload, X } from 'lucide-react'
import {
  IS_CLOUDINARY_READY,
  STORE_CONFIG,
} from '../../config/storeConfig'
import { createProduct } from '../../lib/api'
import { uploadImage } from '../../lib/cloudinary'
import { cn, formatNaira } from '../../lib/format'
import type { Product, Size } from '../../types'
import { SIZES } from '../../types'
import { Button } from '../ui/Button'

interface ProductFormProps {
  password: string
  onCreated: (product: Product) => void
}

interface FieldErrors {
  name?: string
  price?: string
  category?: string
  sizes?: string
  image?: string
}

interface ImageSlot {
  id: number
  file: File | null
  preview: string
  url: string
}

const newSlot = (id: number): ImageSlot => ({
  id,
  file: null,
  preview: '',
  url: '',
})

export function ProductForm({ password, onCreated }: ProductFormProps) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [sizes, setSizes] = useState<Size[]>([])
  const [featured, setFeatured] = useState(false)

  const [slots, setSlots] = useState<ImageSlot[]>(() => [newSlot(1), newSlot(2)])

  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [failure, setFailure] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const nextSlotId = useRef(3)

  const updateSlot = (id: number, patch: Partial<ImageSlot>) => {
    setSlots((current) =>
      current.map((slot) => (slot.id === id ? { ...slot, ...patch } : slot)),
    )
  }

  const pickFile = (id: number, file: File | undefined) => {
    if (!file) return
    const preview = URL.createObjectURL(file)
    setSlots((current) =>
      current.map((slot) => {
        if (slot.id !== id) return slot
        if (slot.preview) URL.revokeObjectURL(slot.preview)
        return { ...slot, file, preview, url: '' }
      }),
    )
    setErrors((current) => ({ ...current, image: undefined }))
  }

  const clearSlot = (id: number) => {
    const target = slots.find((slot) => slot.id === id)
    if (target?.preview) URL.revokeObjectURL(target.preview)
    updateSlot(id, { file: null, preview: '', url: '' })
  }

  const addSlot = () => {
    setSlots((current) => [...current, newSlot(nextSlotId.current++)])
  }

  const removeSlot = (id: number) => {
    const target = slots.find((slot) => slot.id === id)
    if (target?.preview) URL.revokeObjectURL(target.preview)
    setSlots((current) =>
      current.length > 1 ? current.filter((slot) => slot.id !== id) : current,
    )
  }

  const toggleSize = (size: Size) => {
    setSizes((current) =>
      current.includes(size)
        ? current.filter((item) => item !== size)
        : [...current, size],
    )
    setErrors((current) => ({ ...current, sizes: undefined }))
  }

  const reset = () => {
    setName('')
    setPrice('')
    setCategory('')
    setDescription('')
    setSizes([])
    setFeatured(false)
    slots.forEach((slot) => {
      if (slot.preview) URL.revokeObjectURL(slot.preview)
    })
    setSlots([newSlot(nextSlotId.current++), newSlot(nextSlotId.current++)])
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return

    const next: FieldErrors = {}
    if (name.trim().length < 3) next.name = 'Give the pair a name'
    const numericPrice = Number(price)
    if (!numericPrice || numericPrice <= 0) next.price = 'Enter a price in ₦'
    if (!category.trim()) next.category = 'Pick or type a category'
    if (sizes.length === 0) next.sizes = 'Select at least one size'
    const hasImage = slots.some((slot) => slot.file || slot.url.trim())
    if (!hasImage) next.image = 'Upload an image or paste its URL'

    setErrors(next)
    if (Object.keys(next).length > 0) {
      setFailure('Check the highlighted fields.')
      return
    }

    setSubmitting(true)
    setFailure(null)
    setSuccess(null)

    try {
      const images: string[] = []
      for (const slot of slots) {
        if (slot.file) {
          images.push(await uploadImage(slot.file))
        } else if (slot.url.trim()) {
          images.push(slot.url.trim())
        }
      }

      if (!images.length) {
        setFailure('Add at least one product image.')
        return
      }

      const result = await createProduct(password, {
        name: name.trim(),
        price: numericPrice,
        category: category.trim(),
        description: description.trim(),
        imageUrl: images[0],
        secondaryImageUrl: images[1],
        images,
        sizes,
        inStock: true,
        featured,
      })

      if (!result.success || !result.data) {
        setFailure(result.message ?? 'The backend rejected this product.')
        return
      }

      onCreated(result.data)
      setSuccess(`${result.data.name} is live on the storefront.`)
      reset()
    } catch (error) {
      setFailure(
        error instanceof Error ? error.message : 'Something went wrong.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={submit}
      className="border border-white/10 bg-white/[0.02] p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight">
            Add a product
          </h2>
          <p className="mt-1 text-[12px] leading-relaxed text-smoke">
            Images go to Cloudinary, the row goes to your sheet. The shop
            updates instantly.
          </p>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-smoke sm:block">
          Step 01
        </span>
      </div>

      {!IS_CLOUDINARY_READY && (
        <p className="mt-4 border border-champagne/25 bg-champagne/5 px-3 py-2 font-mono text-[9px] leading-relaxed tracking-[0.1em] text-champagne/90">
          Cloudinary is not configured — paste an image URL instead of
          uploading.
        </p>
      )}

      {/* images — first slot is the primary, the rest form the gallery */}
      <div className="mt-6 space-y-3">
        <div className="grid gap-4 sm:grid-cols-2">
          {slots.map((slot, index) => (
            <div key={slot.id}>
              <ImageDropzone
                label={
                  index === 0
                    ? 'Primary image'
                    : index === 1
                      ? 'Hover image (optional)'
                      : `Image ${index + 1}`
                }
                required={index === 0}
                preview={slot.preview}
                onPick={(file) => pickFile(slot.id, file)}
                onClear={() => clearSlot(slot.id)}
                error={index === 0 ? errors.image : undefined}
                disabled={submitting}
              />
              <input
                value={slot.url}
                onChange={(event) => {
                  updateSlot(slot.id, { url: event.target.value })
                  if (index === 0) {
                    setErrors((current) => ({ ...current, image: undefined }))
                  }
                }}
                placeholder={
                  index === 0
                    ? '…or paste the primary image URL'
                    : '…or paste an image URL'
                }
                className="field mt-2 text-[12px]"
                aria-label={
                  index === 0 ? 'Primary image URL' : `Image ${index + 1} URL`
                }
                disabled={Boolean(slot.file)}
              />
              {index > 0 && slots.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSlot(slot.id)}
                  className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-smoke transition-colors hover:text-red-300"
                >
                  Remove this image
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addSlot}
          disabled={submitting}
          className="inline-flex items-center gap-2 border border-white/12 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-alabaster/75 transition-colors hover:border-champagne/50 hover:text-champagne"
        >
          <ImagePlus size={12} />
          Add another image
        </button>
      </div>

      {/* details */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <input
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setErrors((current) => ({ ...current, name: undefined }))
            }}
            placeholder="Product name — e.g. Court Icon Low"
            className={cn('field', errors.name && 'border-red-400/60')}
            aria-label="Product name"
          />
          {errors.name && (
            <p className="mt-1.5 font-mono text-[9px] text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <input
            value={price}
            onChange={(event) => {
              setPrice(event.target.value)
              setErrors((current) => ({ ...current, price: undefined }))
            }}
            type="number"
            min={0}
            step={500}
            placeholder="Price in ₦"
            className={cn('field', errors.price && 'border-red-400/60')}
            aria-label="Price in Naira"
          />
          {price && !errors.price && (
            <p className="mt-1.5 font-mono text-[9px] text-smoke">
              {formatNaira(Number(price))}
            </p>
          )}
          {errors.price && (
            <p className="mt-1.5 font-mono text-[9px] text-red-400">
              {errors.price}
            </p>
          )}
        </div>

        <div>
          <input
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              setErrors((current) => ({ ...current, category: undefined }))
            }}
            list="temple-categories"
            placeholder="Category"
            className={cn('field', errors.category && 'border-red-400/60')}
            aria-label="Category"
          />
          <datalist id="temple-categories">
            {[
              'Casual',
              'Running',
              'Basketball',
              'Lifestyle',
              'Classic Low-Top',
              'High-Top',
            ].map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
          {errors.category && (
            <p className="mt-1.5 font-mono text-[9px] text-red-400">
              {errors.category}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            placeholder="Description — materials, fit, standout details"
            className="field resize-none"
            aria-label="Product description"
          />
        </div>
      </div>

      {/* sizes */}
      <div className="mt-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
          Available sizes
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SIZES.map((size) => {
            const active = sizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                aria-pressed={active}
                className={cn(
                  'h-9 min-w-11 border px-3 font-mono text-[11px] transition-all duration-300',
                  active
                    ? 'border-champagne bg-champagne text-obsidian'
                    : 'border-white/15 text-alabaster/70 hover:border-white/35 hover:text-alabaster',
                  errors.sizes && !active && 'border-red-400/40',
                )}
              >
                {size}
              </button>
            )
          })}
        </div>
        {errors.sizes && (
          <p className="mt-1.5 font-mono text-[9px] text-red-400">
            {errors.sizes}
          </p>
        )}
      </div>

      {/* featured */}
      <button
        type="button"
        onClick={() => setFeatured((value) => !value)}
        role="switch"
        aria-checked={featured}
        className="mt-5 flex w-full items-center justify-between border border-white/10 px-4 py-3 text-left transition-colors hover:border-white/20"
      >
        <span>
          <span className="block text-[12px] font-medium">Featured pair</span>
          <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-smoke">
            Appears in the hero stage & curated edit
          </span>
        </span>
        <span
          className={cn(
            'relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300',
            featured ? 'bg-champagne' : 'bg-white/15',
          )}
        >
          <span
            className={cn(
              'absolute top-0.5 size-4 rounded-full bg-obsidian transition-all duration-300',
              featured ? 'left-[18px]' : 'left-0.5',
            )}
          />
        </span>
      </button>

      {failure && (
        <p className="mt-4 border border-red-400/30 bg-red-400/5 px-3 py-2 font-mono text-[9px] leading-relaxed text-red-300">
          {failure}
        </p>
      )}

      {success && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 border border-paid/30 bg-paid/5 px-3 py-2 font-mono text-[9px] leading-relaxed text-paid"
        >
          <CheckCircle2 size={12} />
          {success}
        </motion.p>
      )}

      <Button type="submit" disabled={submitting} className="mt-5 w-full">
        {submitting ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Plus size={14} />
        )}
        {submitting ? 'Publishing…' : 'Publish product'}
      </Button>

      <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-smoke/60">
        {STORE_CONFIG.CLOUDINARY_CLOUD_NAME
          ? `Cloudinary · ${STORE_CONFIG.CLOUDINARY_CLOUD_NAME}`
          : 'Manual URLs only'}
      </p>
    </form>
  )
}

/* ── image picker ──────────────────────────────────────────────── */

interface ImageDropzoneProps {
  label: string
  required?: boolean
  preview: string
  onPick: (file: File | undefined) => void
  onClear?: () => void
  error?: string
  disabled?: boolean
}

function ImageDropzone({
  label,
  required,
  preview,
  onPick,
  onClear,
  error,
  disabled,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div>
      <div
        className={cn(
          'relative flex aspect-[4/3] items-center justify-center overflow-hidden border border-dashed transition-colors',
          error
            ? 'border-red-400/50'
            : 'border-white/15 hover:border-champagne/50',
        )}
      >
        {preview ? (
          <>
            <img
              src={preview}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            {onClear && (
              <button
                type="button"
                onClick={onClear}
                className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-obsidian/80 text-alabaster backdrop-blur transition-colors hover:text-red-400"
                aria-label={`Remove ${label}`}
              >
                <X size={12} />
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
            className="flex flex-col items-center gap-2 px-4 py-6 text-center"
          >
            {IS_CLOUDINARY_READY ? (
              <ImagePlus size={18} className="text-smoke" />
            ) : (
              <Upload size={18} className="text-smoke" />
            )}
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-smoke">
              {label}
              {required ? ' · required' : ''}
            </span>
            <span className="text-[10px] text-smoke/60">JPG or PNG</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          onPick(event.target.files?.[0])
          event.currentTarget.value = ''
        }}
      />
    </div>
  )
}
