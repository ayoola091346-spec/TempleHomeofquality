import {
  Footprints,
  Gem,
  HeartHandshake,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { SELLER_WHATSAPP_LINK } from '../../config/storeConfig'
import { Eyebrow, Reveal } from '../ui/Reveal'

const REASONS = [
  {
    title: 'Stylish Footwear',
    body: 'Court classics, bold high-tops and modern runners — pairs chosen to lift an outfit.',
    icon: Sparkles,
  },
  {
    title: 'Quality-Focused Selection',
    body: 'Every style in the showcase is selected with materials and finishing in mind.',
    icon: Gem,
  },
  {
    title: 'Everyday Comfort',
    body: 'Cushioned soles and considered fits for long days on your feet.',
    icon: Footprints,
  },
  {
    title: 'Easy WhatsApp Enquiries',
    body: 'Tap any pair and message us directly — no account, no complicated checkout.',
    icon: MessageCircle,
  },
  {
    title: 'Convenient Shopping',
    body: 'Browse by category, save a cart and review your order before sending it.',
    icon: ShoppingBag,
  },
]

export function WhyShop() {
  return (
    <section className="relative overflow-hidden bg-alabaster py-20 text-obsidian lg:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow index="05" tone="light">
              Why shop with us
            </Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
              A better way to find your next pair
            </h2>
          </div>
          <p className="max-w-xs text-[12px] leading-relaxed text-obsidian/60">
            Straightforward browsing, honest product details and a real person
            on the other end of the chat.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden border border-obsidian/12 bg-obsidian/12 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Reveal
                key={reason.title}
                delay={index * 0.06}
                className="relative bg-alabaster p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-obsidian/35">
                    0{index + 1}
                  </span>
                  <Icon size={17} strokeWidth={1.5} className="text-electric" />
                </div>

                <h3 className="mt-8 font-display text-lg leading-tight font-bold tracking-tight">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-obsidian/60">
                  {reason.body}
                </p>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="flex max-w-md items-center gap-2 text-[12px] leading-relaxed text-obsidian/55">
            <HeartHandshake size={15} className="shrink-0 text-electric" />
            Not sure which pair suits you? Send us a message and we'll help you
            choose.
          </p>
          <a
            href={SELLER_WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-obsidian px-6 py-3.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-electric"
          >
            <MessageCircle size={13} />
            Talk to us on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  )
}
