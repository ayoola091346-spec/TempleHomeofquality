import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react'
import { OrderSummaryModal } from '../components/cart/OrderSummaryModal'
import { Button, ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { useStore } from '../context/StoreContext'
import { optimizeImage } from '../lib/cloudinary'
import { cn, formatNaira } from '../lib/format'
import { onImageError } from '../lib/preload'
import {
  buildOrderMessage,
  cartToOrderLines,
  generateOrderId,
  openWhatsApp,
  orderTotal,
} from '../lib/whatsapp'
import type { OrderDraft } from '../lib/whatsapp'

interface DeliveryForm {
  name: string
  location: string
  address: string
}

type FormErrors = Partial<Record<keyof DeliveryForm, string>>

const EMPTY_FORM: DeliveryForm = { name: '', location: '', address: '' }

export function CartPage() {
  const {
    cart,
    subtotal,
    setQuantity,
    removeFromBag,
    clearBag,
    pushToast,
  } = useStore()

  const [form, setForm] = useState<DeliveryForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [draft, setDraft] = useState<OrderDraft | null>(null)

  const update = (field: keyof DeliveryForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) next.name = 'Enter the name for delivery'
    if (form.location.trim().length < 2)
      next.location = 'State or city is required'
    if (form.address.trim().length < 6)
      next.address = 'Add a street address or delivery note'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleCheckout = () => {
    if (!validate()) {
      pushToast('Complete the delivery details first', 'error')
      return
    }

    setDraft({
      orderId: generateOrderId(),
      customerName: form.name.trim(),
      location: form.location.trim(),
      address: form.address.trim(),
      lines: cartToOrderLines(cart),
      total: orderTotal(cartToOrderLines(cart)),
    })
  }

  const sendOrder = () => {
    if (!draft) return
    openWhatsApp(buildOrderMessage(draft))
    clearBag()
    setForm(EMPTY_FORM)
    setDraft(null)
    pushToast(`Order ${draft.orderId} sent to WhatsApp`, 'success')
  }

  if (cart.length === 0) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-obsidian px-6 pt-20 text-center">
        <span className="grid size-16 place-items-center rounded-full border border-white/10">
          <ShoppingBag size={22} strokeWidth={1.3} className="text-smoke" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            Your cart is empty
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-smoke">
            Nothing selected yet. Browse the collection and add a pair to begin
            your order.
          </p>
        </div>
        <ButtonLink to="/shop">
          Explore the collection
          <ArrowRight size={14} />
        </ButtonLink>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-obsidian pt-24 pb-24 sm:pt-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-smoke transition-colors hover:text-champagne"
          >
            <ArrowLeft
              size={12}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Continue shopping
          </Link>

          <div className="mt-5 flex items-end justify-between gap-4">
            <h1 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.92] font-extrabold tracking-[-0.035em]">
              Your cart
            </h1>
            <span className="pb-2 font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
              {cart.length} {cart.length === 1 ? 'line' : 'lines'}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          {/* lines */}
          <div>
            <ul className="border-t border-white/10">
              <AnimatePresence initial={false}>
                {cart.map((item) => (
                  <motion.li
                    key={`${item.product.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-3 border-b border-white/10 py-6 sm:gap-5"
                  >
                    <Link
                      to="/shop"
                      className="relative h-32 w-20 shrink-0 overflow-hidden bg-graphite sm:w-24"
                    >
                      <img
                        src={optimizeImage(item.product.imageUrl, 400)}
                        alt={item.product.name}
                        onError={onImageError}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-champagne">
                          {item.product.category}
                        </p>
                        <h2 className="mt-1 truncate text-[15px] font-medium">
                          {item.product.name}
                        </h2>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">
                          EU size {item.size}
                        </p>
                        <p className="mt-2 font-mono text-[12px] text-alabaster/70">
                          {formatNaira(item.product.price)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                        <div className="flex items-center border border-white/12">
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity(
                                item.product.id,
                                item.size,
                                item.quantity - 1,
                              )
                            }
                            className="grid size-9 place-items-center text-smoke transition-colors hover:text-alabaster"                            aria-label={`Decrease quantity of ${item.product.name}`}
                          >
                            <Minus size={11} />
                          </button>
                          <span className="w-7 text-center font-mono text-[11px]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setQuantity(
                                item.product.id,
                                item.size,
                                item.quantity + 1,
                              )
                            }
                            className="grid size-9 place-items-center text-smoke transition-colors hover:text-alabaster"
                            aria-label={`Increase quantity of ${item.product.name}`}
                          >
                            <Plus size={11} />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-mono text-[13px] text-champagne">
                            {formatNaira(item.product.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromBag(item.product.id, item.size)
                            }
                            className="grid size-9 place-items-center text-smoke transition-colors hover:text-red-400"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            {/* delivery details */}
            <div className="mt-10">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.26em] text-smoke">
                Delivery details
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <input
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    placeholder="Full name"
                    className={cn('field', errors.name && 'border-red-400/60')}
                    aria-label="Customer name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[9px] text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    value={form.location}
                    onChange={(event) => update('location', event.target.value)}
                    placeholder="State / city"
                    className={cn(
                      'field',
                      errors.location && 'border-red-400/60',
                    )}
                    aria-label="Delivery state or city"
                    aria-invalid={Boolean(errors.location)}
                  />
                  {errors.location && (
                    <p className="mt-1.5 font-mono text-[9px] text-red-400">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <textarea
                    value={form.address}
                    onChange={(event) => update('address', event.target.value)}
                    placeholder="Street address or delivery note"
                    rows={3}
                    className={cn(
                      'field resize-none',
                      errors.address && 'border-red-400/60',
                    )}
                    aria-label="Street address or delivery note"
                    aria-invalid={Boolean(errors.address)}
                  />
                  {errors.address && (
                    <p className="mt-1.5 font-mono text-[9px] text-red-400">
                      {errors.address}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* summary */}
          <aside className="h-fit border border-white/10 bg-white/[0.02] p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-lg font-bold tracking-tight">
              Order summary
            </h2>

            <dl className="mt-5 space-y-2.5 text-[12.5px]">
              <div className="flex justify-between">
                <dt className="text-smoke">Subtotal</dt>
                <dd className="font-mono">{formatNaira(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-smoke">Delivery</dt>
                <dd className="font-mono text-smoke">Confirmed in chat</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-5">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
                Total
              </span>
              <span className="font-mono text-xl text-champagne">
                {formatNaira(subtotal)}
              </span>
            </div>

            <Button onClick={handleCheckout} className="mt-6 w-full">
              Checkout via WhatsApp
              <ArrowRight size={14} />
            </Button>

            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              <li className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-smoke">
                <ShieldCheck size={12} className="text-champagne/70" />
                Order confirmed on WhatsApp
              </li>
              <li className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-smoke">
                <Truck size={12} className="text-champagne/70" />
                Delivery arranged in chat
              </li>
            </ul>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {draft && (
          <OrderSummaryModal
            draft={draft}
            onClose={() => setDraft(null)}
            onSend={sendOrder}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
