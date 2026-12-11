import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, MessageCircle } from 'lucide-react'
import { optimizeImage } from '../../lib/cloudinary'
import { cn, formatNaira } from '../../lib/format'
import { onImageError } from '../../lib/preload'
import { productImages } from '../../lib/productImages'
import { buildProductEnquiry, whatsAppLink } from '../../lib/whatsapp'
import type { Product } from '../../types'
import { Magnetic } from '../ui/Button'

interface ProductCardProps {
  product: Product
  onInspect: (product: Product) => void
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const images = productImages(product)
  const primary = images[0] ?? product.imageUrl
  const secondary = images[1]

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onInspect(product)}
        className="block w-full text-left"
        aria-label={`Quick inspect ${product.name}`}
      >
        <motion.div
          layoutId={`product-media-${product.id}`}
          className="relative aspect-[3/4] w-full overflow-hidden bg-graphite"
        >
          <img
            src={optimizeImage(primary, 700)}
            alt={product.name}
            loading="lazy"
            onError={onImageError}
            className={cn(
              'absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
              hovered && secondary ? 'scale-105 opacity-0' : 'scale-100 opacity-100',
            )}
          />
          {secondary && (
            <img
              src={optimizeImage(secondary, 700)}
              alt={`${product.name} — alternate view`}
              loading="lazy"
              onError={onImageError}
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
                hovered ? 'scale-105 opacity-100' : 'scale-100 opacity-0',
              )}
            />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* status */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {!product.inStock && (
              <span className="bg-obsidian/85 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-alabaster/80 backdrop-blur">
                Sold out
              </span>
            )}
            {product.featured && product.inStock && (
              <span className="bg-electric px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-alabaster">
                Featured
              </span>
            )}
          </div>

          {/* quick inspect */}
          <div
            className={cn(
              'absolute inset-x-0 bottom-0 flex justify-center pb-4 transition-all duration-500',
              hovered
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-3 opacity-0',
            )}
          >
            <Magnetic strength={0.18}>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-alabaster">
                <Eye size={12} />
                Quick inspect
              </span>
            </Magnetic>
          </div>
        </motion.div>
      </button>

      <div className="mt-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[13px] font-medium text-alabaster">
              {product.name}
            </h3>
            <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.18em] text-smoke">
              {product.category}
            </p>
          </div>
          <a
            href={whatsAppLink(buildProductEnquiry(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            aria-label={`Order ${product.name} on WhatsApp`}
            className="grid size-9 shrink-0 place-items-center border border-white/12 text-smoke transition-colors duration-300 hover:border-electric hover:bg-electric hover:text-alabaster"
          >
            <MessageCircle size={12} />
          </a>
        </div>
        <span className="mt-1.5 block font-mono text-[12px] text-champagne">
          {formatNaira(product.price)}
        </span>
      </div>
    </motion.article>
  )
}
