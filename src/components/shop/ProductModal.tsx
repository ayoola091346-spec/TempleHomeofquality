import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { optimizeImage } from '../../lib/cloudinary'
import { cn, formatNaira } from '../../lib/format'
import { productImages } from '../../lib/productImages'
import { onImageError } from '../../lib/preload'
import {
  buildProductEnquiry,
  openWhatsApp,
} from '../../lib/whatsapp'
import type { Product, Size } from '../../types'
import { Button } from '../ui/Button'

const EASE = [0.16, 1, 0.3, 1] as const

interface ProductModalProps {
  product: Product
  onClose: () => void
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToBag, pushToast } = useStore()
  const [size, setSize] = useState<Size | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [imageIndex, setImageIndex] = useState(0)
  const [shake, setShake] = useState(0)

  const images = useMemo(() => productImages(product), [product])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  const requiresSize = () => {
    if (product.sizes.length === 0) return false
    if (size) return false
    setShake((count) => count + 1)
    pushToast('Select a size to continue', 'error')
    return true
  }

  const handleAddToBag = () => {
    if (requiresSize() || !size) return
    addToBag(product, size, quantity)
    pushToast(`${product.name} added to your bag`, 'success')
    onClose()
  }

  const handleBuyNow = () => {
    if (requiresSize() || !size) return
    openWhatsApp(buildProductEnquiry(product.name, size))
    pushToast(`${product.name} opened in WhatsApp`, 'info')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative grid max-h-[92dvh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-white/10 bg-obsidian md:grid-cols-[1.02fr_1fr] md:overflow-hidden"
      >
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-obsidian/70 text-alabaster/80 backdrop-blur transition-colors hover:text-champagne"
          aria-label="Close quick view"
        >
          <X size={16} />
        </button>

        {/* media */}
        <motion.div
          layoutId={`product-media-${product.id}`}
          className="relative aspect-[4/5] w-full bg-graphite md:aspect-auto md:h-full md:min-h-[560px]"
        >
          <img
            src={optimizeImage(images[imageIndex] ?? product.imageUrl, 1000)}
            alt={product.name}
            onError={onImageError}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {!product.inStock && (
            <span className="absolute top-4 left-4 bg-obsidian/85 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-alabaster/80 backdrop-blur">
              Sold out
            </span>
          )}

          {images.length > 1 && (
            <div className="absolute bottom-4 left-4 flex gap-2">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImageIndex(index)}
                  aria-label={`View image ${index + 1}`}
                  className={cn(
                    'size-12 overflow-hidden border transition-all duration-300',
                    index === imageIndex
                      ? 'border-champagne'
                      : 'border-white/25 opacity-60 hover:opacity-100',
                  )}
                >
                  <img
                    src={optimizeImage(src, 160)}
                    alt=""
                    onError={onImageError}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* details */}
        <div className="flex flex-col overflow-y-auto px-6 py-8 sm:px-8 md:py-10">
          <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-champagne">
            {product.category}
          </p>
          <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-tight sm:text-[28px]">
            {product.name}
          </h2>
          <p className="mt-2 font-mono text-lg text-alabaster">
            {formatNaira(product.price)}
          </p>

          <p className="mt-5 text-[13px] leading-relaxed text-smoke">
            {product.description}
          </p>

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
                Select size (EU)
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke/60">
                38 – 46
              </span>
            </div>

            <motion.div
              key={shake}
              animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap gap-2"
            >
              {product.sizes.map((option) => {
                const selected = size === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    aria-pressed={selected}
                    className={cn(
                      'relative h-10 min-w-12 border px-3 font-mono text-[11px] tracking-wider transition-all duration-300',
                      selected
                        ? 'border-champagne bg-champagne text-obsidian'
                        : 'border-white/15 text-alabaster/75 hover:border-champagne/60 hover:text-alabaster',
                      !size && shake > 0 && 'border-red-400/60',
                    )}
                  >
                    {option}
                    {selected && (
                      <Check
                        size={10}
                        className="absolute top-1 right-1 opacity-70"
                      />
                    )}
                  </button>
                )
              })}
            </motion.div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
              Quantity
            </span>
            <div className="flex items-center border border-white/15">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="grid size-9 place-items-center text-smoke transition-colors hover:text-alabaster"
                aria-label="Decrease quantity"
              >
                <Minus size={12} />
              </button>
              <span className="w-8 text-center font-mono text-[12px]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                className="grid size-9 place-items-center text-smoke transition-colors hover:text-alabaster"
                aria-label="Increase quantity"
              >
                <Plus size={12} />
              </button>
            </div>
          </div>

          <div className="mt-auto space-y-2.5 pt-7">
            <Button
              onClick={handleAddToBag}
              disabled={!product.inStock}
              className="w-full"
            >
              <ShoppingBag size={14} />
              {product.inStock ? 'Add to bag' : 'Sold out'}
            </Button>
            <Button
              variant="outline"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="w-full"
            >
              <MessageCircle size={14} />
              Order on WhatsApp
            </Button>
            <p className="pt-1 text-center font-mono text-[9px] leading-relaxed uppercase tracking-[0.14em] text-smoke/70">
              Demo product · price and availability confirmed on WhatsApp
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
