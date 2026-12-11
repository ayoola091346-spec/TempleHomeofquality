import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { setProductStock } from '../../lib/api'
import { optimizeImage } from '../../lib/cloudinary'
import { cn, formatNaira } from '../../lib/format'
import { onImageError } from '../../lib/preload'
import type { Product } from '../../types'

interface InventoryTableProps {
  password: string
  products: Product[]
  onUpdated: (product: Product) => void
  onError: (message: string) => void
}

export function InventoryTable({
  password,
  products,
  onUpdated,
  onError,
}: InventoryTableProps) {
  const [pending, setPending] = useState<string | null>(null)

  const toggle = async (product: Product) => {
    if (pending) return
    setPending(product.id)
    const result = await setProductStock(password, product.id, !product.inStock)
    setPending(null)

    if (result.success && result.data) {
      onUpdated(result.data)
      return
    }

    onError(result.message ?? 'Could not update stock.')
  }

  return (
    <div className="border border-white/10 bg-white/[0.02]">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <div>
          <h2 className="font-display text-lg font-bold tracking-tight">
            Live inventory
          </h2>
          <p className="mt-1 text-[12px] text-smoke">
            {products.length} {products.length === 1 ? 'pair' : 'pairs'} in the
            catalogue
          </p>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-smoke sm:block">
          Step 02
        </span>
      </div>

      {products.length === 0 ? (
        <p className="px-6 py-14 text-center text-[13px] text-smoke">
          No products yet. Publish your first pair to see it here.
        </p>
      ) : (
        <ul className="divide-y divide-white/8">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-4 px-4 py-3.5 sm:px-6"
            >
              <div className="relative size-14 shrink-0 overflow-hidden bg-graphite">
                <img
                  src={optimizeImage(product.imageUrl, 200)}
                  alt=""
                  onError={onImageError}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium">
                  {product.name}
                </p>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-smoke">
                  {product.category} · {product.sizes.join(' / ')}
                </p>
              </div>

              <span className="hidden font-mono text-[12px] text-champagne sm:block">
                {formatNaira(product.price)}
              </span>

              <button
                type="button"
                role="switch"
                aria-checked={product.inStock}
                aria-label={`Toggle stock for ${product.name}`}
                onClick={() => void toggle(product)}
                disabled={pending === product.id}
                className={cn(
                  'flex shrink-0 items-center gap-2 border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-all duration-300',
                  product.inStock
                    ? 'border-paid/40 bg-paid/10 text-paid'
                    : 'border-white/15 text-smoke',
                )}
              >
                {pending === product.id ? (
                  <Loader2 size={10} className="animate-spin" />
                ) : (
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      product.inStock ? 'bg-paid' : 'bg-smoke/50',
                    )}
                  />
                )}
                {product.inStock ? 'In stock' : 'Sold out'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
