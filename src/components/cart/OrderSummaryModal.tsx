import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Loader2, MessageCircle, X } from 'lucide-react'
import { STORE_CONFIG } from '../../config/storeConfig'
import { formatNaira } from '../../lib/format'
import type { OrderDraft } from '../../lib/whatsapp'
import { lineLabel } from '../../lib/whatsapp'
import { Button } from '../ui/Button'

interface OrderSummaryModalProps {
  draft: OrderDraft
  onClose: () => void
  onSend: () => void
}

export function OrderSummaryModal({
  draft,
  onClose,
  onSend,
}: OrderSummaryModalProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const saveImage = async () => {
    const node = cardRef.current
    if (!node) return
    setSaving(true)
    setError(null)
    try {
      // Loaded on demand — keeps ~200 kB of rasteriser out of the
      // initial bundle for shoppers who never save a summary.
      const { default: html2canvas } = await import('html2canvas')
      const canvas = await html2canvas(node, {
        scale: 2,
        backgroundColor: '#101820',
        useCORS: true,
        logging: false,
      })
      const link = document.createElement('a')
      link.download = `${draft.orderId}-summary.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch {
      setError('Could not save the image. You can screenshot this card instead.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Order summary"
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-h-[92dvh] w-full max-w-md flex-col overflow-y-auto border border-white/10 bg-obsidian"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 grid size-8 place-items-center text-smoke transition-colors hover:text-alabaster"
          aria-label="Close summary"
        >
          <X size={16} />
        </button>

        <div className="px-5 pt-5 pb-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-smoke">
            Pre-payment summary
          </p>
        </div>

        {/* printable / screenshot-able card */}
        <div ref={cardRef} className="mx-5 bg-obsidian p-5">
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-display text-base font-extrabold tracking-[0.2em] uppercase">
                {STORE_CONFIG.BRAND_MARK}
              </p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-smoke">
                Home of Quality Sneakers · {STORE_CONFIG.BRAND_TAGLINE}
              </p>
            </div>
            <span className="border border-champagne/40 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-champagne">
              {draft.orderId}
            </span>
          </div>

          <dl className="mt-4 space-y-2 text-[12px]">
            <div className="flex justify-between gap-4">
              <dt className="text-smoke">Customer</dt>
              <dd className="text-right font-medium text-alabaster">
                {draft.customerName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-smoke">Delivery</dt>
              <dd className="text-right text-alabaster/80">{draft.location}</dd>
            </div>
            {draft.address && (
              <div className="flex justify-between gap-4">
                <dt className="shrink-0 text-smoke">Address</dt>
                <dd className="text-right text-alabaster/80">{draft.address}</dd>
              </div>
            )}
          </dl>

          <ul className="mt-5 space-y-2.5 border-y border-white/10 py-4">
            {draft.lines.map((line, index) => (
              <li
                key={`${line.name}-${index}`}
                className="flex items-start justify-between gap-4 text-[12px]"
              >
                <span className="text-alabaster/85">{lineLabel(line)}</span>
                <span className="shrink-0 font-mono text-[11px] text-alabaster/70">
                  {formatNaira(line.price * line.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
              Grand total
            </span>
            <span className="font-mono text-xl text-champagne">
              {formatNaira(draft.total)}
            </span>
          </div>

          <p className="mt-4 font-mono text-[8px] leading-relaxed tracking-[0.08em] text-smoke/80">
            Delivery and payment are confirmed with you on WhatsApp after we
            check the pair is available.
          </p>
        </div>

        <div className="mt-auto space-y-2 px-5 pt-2 pb-5">
          <Button onClick={onSend} className="w-full">
            <MessageCircle size={14} />
            Continue to WhatsApp
          </Button>
          <Button
            variant="outline"
            onClick={saveImage}
            disabled={saving}
            className="w-full"
          >
            {saving ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Download size={14} />
            )}
            Save summary image
          </Button>
          {error && (
            <p className="pt-1 text-center font-mono text-[9px] leading-relaxed text-red-400">
              {error}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
