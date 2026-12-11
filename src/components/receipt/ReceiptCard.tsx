import type { RefObject } from 'react'
import { BadgeCheck } from 'lucide-react'
import {
  SELLER_WHATSAPP_LINK,
  STORE_CONFIG,
} from '../../config/storeConfig'
import { formatNaira, prettyPhone } from '../../lib/format'

export interface ReceiptData {
  orderId: string
  customer: string
  items: string[]
  total: number
  date: string
}

interface ReceiptCardProps {
  data: ReceiptData
  innerRef: RefObject<HTMLDivElement | null>
}

/**
 * Rendered on cool white so it stays crisp at html2canvas scale 3.
 * No external images — text and rules only — so the export never
 * trips on CORS.
 */
export function ReceiptCard({ data, innerRef }: ReceiptCardProps) {
  return (
    <div
      ref={innerRef}
      className="w-full max-w-[440px] bg-alabaster p-7 text-obsidian"
      style={{ backgroundColor: '#F4F7FA', color: '#101820' }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-[17px] font-extrabold tracking-[0.2em] uppercase">
            {STORE_CONFIG.BRAND_MARK}
          </p>
          <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.14em] text-black/50">
            Home of Quality Sneakers
          </p>
          <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-black/40">
            {STORE_CONFIG.BRAND_TAGLINE}
          </p>
        </div>
        <div
          className="grid size-9 shrink-0 place-items-center bg-[#1373C7]"
          aria-hidden
        >
          <span className="font-display text-[13px] font-extrabold text-[#F4F7FA]">
            T
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-y border-black/10 py-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-black/50">
          Official receipt
        </p>
        <p className="font-mono text-[9px] tracking-[0.1em] text-black/60">
          {data.orderId}
        </p>
      </div>

      {/* paid stamp */}
      <div
        className="mt-5 flex items-center gap-2.5 border px-3.5 py-3"
        style={{
          borderColor: 'rgba(16,185,129,0.35)',
          backgroundColor: 'rgba(16,185,129,0.08)',
        }}
      >
        <span
          className="grid size-6 shrink-0 place-items-center rounded-full"
          style={{ backgroundColor: '#10B981' }}
        >
          <BadgeCheck size={14} color="#F4F7FA" strokeWidth={2.2} />
        </span>
        <div>
          <p
            className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]"
            style={{ color: '#047857' }}
          >
            Paid in full
          </p>
          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-black/40">
            Issued by {STORE_CONFIG.BRAND_NAME}
          </p>
        </div>
      </div>

      <dl className="mt-5 space-y-2">
        <Row label="Date" value={data.date} />
        <Row label="Customer" value={data.customer} />
        <Row label="Items" value={`${data.items.length}`} />
      </dl>

      <div className="mt-5 border-t border-black/10 pt-4">
        <p className="font-mono text-[7px] uppercase tracking-[0.24em] text-black/45">
          Order details
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {data.items.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-start justify-between gap-3 text-[11px]"
            >
              <span className="text-black/75">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-black/15 pt-3.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-black/50">
          Total paid
        </span>
        <span className="font-mono text-[17px] font-medium">
          {formatNaira(data.total)}
        </span>
      </div>

      <div className="mt-6 border-t border-black/10 pt-4">
        <p className="text-[9px] leading-relaxed text-black/50">
          Thank you for shopping with {STORE_CONFIG.BRAND_NAME}. Keep this
          receipt for your records.
        </p>
        <p className="mt-2.5 font-mono text-[7px] uppercase tracking-[0.16em] text-black/35">
          {STORE_CONFIG.LOCATION} ·{' '}
          {prettyPhone(STORE_CONFIG.SELLER_WHATSAPP_NUMBER)}
        </p>
        {SELLER_WHATSAPP_LINK ? (
          <p className="mt-1 font-mono text-[7px] tracking-[0.06em] text-black/30">
            wa.me/{STORE_CONFIG.SELLER_WHATSAPP_NUMBER}
          </p>
        ) : null}
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 font-mono text-[8px] uppercase tracking-[0.16em] text-black/45">
        {label}
      </dt>
      <dd className="text-right text-[11px] text-black/80">{value}</dd>
    </div>
  )
}
