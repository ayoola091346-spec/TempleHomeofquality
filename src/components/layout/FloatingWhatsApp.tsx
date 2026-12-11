import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import {
  SELLER_WHATSAPP_LINK,
  STORE_CONFIG,
} from '../../config/storeConfig'

const MESSAGE = `Hello ${STORE_CONFIG.BRAND_NAME}, I'd like to order a pair of sneakers.`

export function FloatingWhatsApp() {
  if (!SELLER_WHATSAPP_LINK) return null

  return (
    <motion.a
      href={`${SELLER_WHATSAPP_LINK}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Order on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center gap-2.5 rounded-full bg-electric text-alabaster shadow-lg shadow-black/30 transition-colors hover:bg-champagne hover:text-obsidian sm:right-6 sm:bottom-6 sm:size-auto sm:py-3 sm:pr-4 sm:pl-3.5"
    >
      <span className="relative flex size-6 items-center justify-center">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-alabaster/25" />
        <MessageCircle size={18} className="relative" strokeWidth={1.8} />
      </span>
      <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] sm:inline">
        Order on WhatsApp
      </span>
    </motion.a>
  )
}
