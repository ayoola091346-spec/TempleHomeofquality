import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Loader2, Lock, ReceiptText } from 'lucide-react'
import { LockScreen } from '../components/admin/LockScreen'
import { ReceiptCard } from '../components/receipt/ReceiptCard'
import type { ReceiptData } from '../components/receipt/ReceiptCard'
import { Button } from '../components/ui/Button'
import { STORE_CONFIG } from '../config/storeConfig'
import { useStore } from '../context/StoreContext'
import { cn, formatNaira } from '../lib/format'

function timestamp(): string {
  return new Date().toLocaleString('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function ReceiptPage() {
  const [params] = useSearchParams()
  const { pushToast } = useStore()

  const [password, setPassword] = useState<string | null>(null)

  // Pre-filled from the WhatsApp checkout link the moment it unlocks.
  const [orderId, setOrderId] = useState(() => params.get('order') ?? '')
  const [customer, setCustomer] = useState(() => params.get('name') ?? '')
  const [items, setItems] = useState(() =>
    (params.get('items') ?? '')
      .split(';')
      .map((item) => item.trim())
      .filter(Boolean)
      .join('\n'),
  )
  const [total, setTotal] = useState(() => params.get('total') ?? '')

  const [receipt, setReceipt] = useState<ReceiptData | null>(null)
  const [generating, setGenerating] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const cardRef = useRef<HTMLDivElement>(null)

  const fromLink = useMemo(
    () => Boolean(params.get('order') || params.get('items')),
    [params],
  )

  if (!password) {
    return (
      <LockScreen
        title="Receipt access"
        subtitle="Generate an official paid receipt. Your order details are kept in the link — they fill in automatically after you unlock."
        onUnlock={setPassword}
      />
    )
  }

  const generate = () => {
    const lines = items
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    const amount = Number(total)

    if (!orderId.trim()) return setError('Order reference is required.')
    if (!customer.trim()) return setError('Customer name is required.')
    if (lines.length === 0) return setError('Add at least one item.')
    if (!amount || amount <= 0) return setError('Enter the total amount paid.')

    setError(null)
    setGenerating(true)
    window.setTimeout(() => {
      setReceipt({
        orderId: orderId.trim().toUpperCase(),
        customer: customer.trim(),
        items: lines,
        total: amount,
        date: timestamp(),
      })
      setGenerating(false)
    }, 450)
  }

  const download = async () => {
    const node = cardRef.current
    if (!node) return
    setSaving(true)
    try {
      const { default: html2canvas } = await import('html2canvas')
      const canvas = await html2canvas(node, {
        scale: 3,
        backgroundColor: '#F4F7FA',
        useCORS: true,
        logging: false,
      })
      const link = document.createElement('a')
      link.download = `${receipt?.orderId ?? STORE_CONFIG.BRAND_MARK}-receipt.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      pushToast('Receipt downloaded', 'success')
    } catch {
      pushToast('Download failed — try a screenshot instead', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-dvh bg-obsidian pt-20 pb-24 sm:pt-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-champagne">
              Owner tools
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
              Receipt generator
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setPassword(null)}
            className="inline-flex items-center gap-2 border border-white/12 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-alabaster/75 transition-colors hover:border-red-400/50 hover:text-red-300"
          >
            <Lock size={12} />
            Lock
          </button>
        </header>

        {fromLink && (
          <p className="mt-5 inline-flex items-center gap-2 border border-paid/25 bg-paid/5 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-paid">
            <ReceiptText size={12} />
            Order link detected — details pre-filled
          </p>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* form */}
          <div>
            <div className="grid gap-3">
              <label className="block">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
                  Order reference
                </span>
                <input
                  value={orderId}
                  onChange={(event) => setOrderId(event.target.value)}
                  placeholder="ORD-4821"
                  className="field font-mono uppercase"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
                  Customer name
                </span>
                <input
                  value={customer}
                  onChange={(event) => setCustomer(event.target.value)}
                  placeholder="Full name"
                  className="field"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
                  Items — one per line
                </span>
                <textarea
                  value={items}
                  onChange={(event) => setItems(event.target.value)}
                  rows={5}
                  placeholder={'1x Court Icon Low (EU 42)\n1x Apex Volta Runner (EU 43)'}
                  className="field resize-none font-mono text-[12px] leading-relaxed"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
                  Total paid (₦)
                </span>
                <input
                  value={total}
                  onChange={(event) => setTotal(event.target.value)}
                  inputMode="numeric"
                  placeholder="45000"
                  className="field font-mono"
                />
                {Number(total) > 0 && (
                  <span className="mt-1.5 block font-mono text-[9px] text-smoke">
                    {formatNaira(Number(total))}
                  </span>
                )}
              </label>
            </div>

            {error && (
              <p className="mt-3 border border-red-400/30 bg-red-400/5 px-3 py-2 font-mono text-[9px] text-red-300">
                {error}
              </p>
            )}

            <Button
              onClick={generate}
              disabled={generating}
              className="mt-5 w-full"
            >
              {generating ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <ReceiptText size={14} />
              )}
              {receipt ? 'Regenerate receipt' : 'Generate official paid receipt'}
            </Button>

            <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.16em] text-smoke/60">
              Owner tool · issue only after payment is confirmed
            </p>
          </div>

          {/* preview */}
          <div className={cn('flex flex-col items-center')}>
            <AnimatePresence mode="wait">
              {receipt ? (
                <motion.div
                  key={receipt.orderId + receipt.date}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <div className="flex justify-center shadow-2xl shadow-black/50">
                    <ReceiptCard data={receipt} innerRef={cardRef} />
                  </div>

                  <Button
                    onClick={() => void download()}
                    disabled={saving}
                    variant="outline"
                    className="mx-auto mt-6 w-full max-w-[440px]"
                  >
                    {saving ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Download size={14} />
                    )}
                    Download official receipt (PNG)
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] w-full max-w-[440px] flex-col items-center justify-center gap-3 border border-dashed border-white/12 px-6 text-center"
                >
                  <ReceiptText size={22} className="text-smoke/50" />
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke/60">
                    Receipt preview
                  </p>
                  <p className="max-w-[26ch] text-[11px] leading-relaxed text-smoke/70">
                    Fill in the order details and generate — a branded,
                    downloadable receipt appears here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
