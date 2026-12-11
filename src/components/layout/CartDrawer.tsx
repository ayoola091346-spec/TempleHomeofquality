import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { formatNaira } from '../../lib/format'
import { optimizeImage } from '../../lib/cloudinary'
import { onImageError } from '../../lib/preload'
import { ButtonLink } from '../ui/Button'

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    subtotal,
    setQuantity,
    removeFromBag,
  } = useStore()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close bag"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[60] cursor-default bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-[420px] flex-col border-l border-white/10 bg-obsidian"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={15} className="text-champagne" />
                <h2 className="font-mono text-[10px] uppercase tracking-[0.28em]">
                  Your cart
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="grid size-9 place-items-center text-smoke transition-colors hover:text-alabaster"
                aria-label="Close bag"
              >
                <X size={17} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <span className="grid size-14 place-items-center rounded-full border border-white/10">
                    <ShoppingBag size={18} strokeWidth={1.4} className="text-smoke" />
                  </span>
                  <p className="text-sm text-smoke">Your cart is empty.</p>
                  <ButtonLink
                    to="/shop"
                    variant="outline"
                    size="sm"
                    onClick={() => setCartOpen(false)}
                  >
                    Browse the collection
                  </ButtonLink>
                </div>
              ) : (
                <ul className="divide-y divide-white/8">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.size}`}
                      className="flex gap-4 py-5"
                    >
                      <Link
                        to="/shop"
                        onClick={() => setCartOpen(false)}
                        className="relative h-24 w-20 shrink-0 overflow-hidden bg-graphite"
                      >
                        <img
                          src={optimizeImage(item.product.imageUrl, 300)}
                          alt={item.product.name}
                          loading="lazy"
                          onError={onImageError}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <p className="truncate text-[13px] font-medium">
                            {item.product.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">
                            EU size {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-white/12">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.product.id, item.size, item.quantity - 1)
                              }
                              className="grid size-8 place-items-center text-smoke transition-colors hover:text-alabaster"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="w-6 text-center font-mono text-[11px]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(item.product.id, item.size, item.quantity + 1)
                              }
                              className="grid size-8 place-items-center text-smoke transition-colors hover:text-alabaster"
                              aria-label="Increase quantity"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <span className="font-mono text-[12px] text-champagne">
                            {formatNaira(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromBag(item.product.id, item.size)}
                        className="grid size-8 place-items-center self-start text-smoke transition-colors hover:text-red-400"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <footer className="border-t border-white/10 px-6 py-5">
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-smoke">
                    Subtotal
                  </span>
                  <span className="font-mono text-lg text-alabaster">
                    {formatNaira(subtotal)}
                  </span>
                </div>
                <ButtonLink
                  to="/cart"
                  onClick={() => setCartOpen(false)}
                  className="w-full"
                >
                  Review & checkout
                  <ArrowRight size={14} />
                </ButtonLink>
                <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
                  Delivery arranged on WhatsApp
                </p>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
