import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import {
  SELLER_WHATSAPP_LINK,
  STORE_CONFIG,
} from '../../config/storeConfig'
import { prettyPhone } from '../../lib/format'

const CATEGORIES = [
  'Casual',
  'Running',
  'Basketball',
  'Lifestyle',
  'High-Top',
  'Classic Low-Top',
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-obsidian">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 pb-8 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center bg-electric font-display text-base font-extrabold text-alabaster">
                T
              </span>
              <div>
                <p className="font-display text-xl leading-none font-extrabold tracking-[0.2em] uppercase">
                  {STORE_CONFIG.BRAND_MARK}
                </p>
                <p className="mt-1.5 font-mono text-[8px] tracking-[0.16em] text-smoke uppercase">
                  Home of Quality Sneakers
                </p>
              </div>
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-smoke">
              {STORE_CONFIG.BRAND_DESCRIPTION}
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.24em] text-champagne">
              {STORE_CONFIG.BRAND_TAGLINE}
            </p>

            <a
              href={SELLER_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-champagne"
            >
              <MessageCircle size={13} />
              Chat with us
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="eyebrow mb-4">Shop</p>
              <ul className="space-y-2.5 text-[13px] text-alabaster/70">
                <li>
                  <Link to="/shop" className="transition-colors hover:text-champagne">
                    All sneakers
                  </Link>
                </li>
                {CATEGORIES.slice(0, 3).map((category) => (
                  <li key={category}>
                    <Link
                      to={`/shop?category=${encodeURIComponent(category)}`}
                      className="transition-colors hover:text-champagne"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow mb-4">Explore</p>
              <ul className="space-y-2.5 text-[13px] text-alabaster/70">
                <li>
                  <Link to="/about" className="transition-colors hover:text-champagne">
                    About Temple
                  </Link>
                </li>
                <li>
                  <Link to="/#categories" className="transition-colors hover:text-champagne">
                    Categories
                  </Link>
                </li>
                <li>
                  <Link to="/#contact" className="transition-colors hover:text-champagne">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="transition-colors hover:text-champagne">
                    Your cart
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow mb-4">Find us</p>
              <p className="flex items-start gap-2 text-[13px] leading-relaxed text-alabaster/70">
                <MapPin size={13} className="mt-0.5 shrink-0 text-champagne" />
                {STORE_CONFIG.LOCATION}
              </p>
              <a
                href={SELLER_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 font-mono text-[12px] text-alabaster/80 transition-colors hover:text-champagne"
              >
                <MessageCircle size={12} className="shrink-0 text-champagne" />
                {prettyPhone(STORE_CONFIG.SELLER_WHATSAPP_NUMBER)}
              </a>
              <p className="mt-4 text-[11px] leading-relaxed text-smoke">
                Questions about a pair? Message us on WhatsApp and we'll help you
                choose.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-5 font-mono text-[9px] leading-relaxed tracking-[0.12em] text-smoke/70">
          Demonstration store — product names, prices and sizes are sample
          content for this presentation, not confirmed inventory.
        </p>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
            © {year} {STORE_CONFIG.BRAND_NAME}. All rights reserved.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
            Designed & built by{' '}
            <span className="text-champagne">
              {STORE_CONFIG.DEVELOPER_INFO.name}
            </span>
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden text-center leading-none"
      >
        <span className="block translate-y-[18%] font-display text-[18vw] font-extrabold tracking-tight text-white/[0.035]">
          {STORE_CONFIG.BRAND_MARK}
        </span>
      </div>
    </footer>
  )
}
