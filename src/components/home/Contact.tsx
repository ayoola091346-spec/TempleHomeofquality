import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import {
  SELLER_WHATSAPP_LINK,
  STORE_CONFIG,
} from '../../config/storeConfig'
import { prettyPhone } from '../../lib/format'
import { Eyebrow, Reveal } from '../ui/Reveal'
import { Magnetic } from '../ui/Button'

const MESSAGE = `Hello ${STORE_CONFIG.BRAND_NAME}, I'd like to ask about your sneakers.`

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 bg-obsidian py-20 lg:py-28"
    >
      <div
        aria-hidden
        className="blue-bloom pointer-events-none absolute -right-32 -bottom-40 size-[34rem] rounded-full blur-3xl"
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <Eyebrow index="09">Contact</Eyebrow>
            <h2 className="mt-5 max-w-lg font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.94] font-extrabold tracking-[-0.035em]">
              Let&rsquo;s find your next pair
            </h2>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-smoke">
              {STORE_CONFIG.BRAND_DESCRIPTION} Send us a message and we&rsquo;ll
              help with sizes, styles and what&rsquo;s currently available.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-white/12">
                  <MapPin size={14} className="text-champagne" />
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-smoke">
                    Location
                  </p>
                  <p className="mt-1 text-[13.5px] text-alabaster/85">
                    {STORE_CONFIG.LOCATION}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-white/12">
                  <MessageCircle size={14} className="text-champagne" />
                </span>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-smoke">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-[13.5px] text-alabaster/85">
                    {prettyPhone(STORE_CONFIG.SELLER_WHATSAPP_NUMBER)}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-br from-electric/15 via-white/[0.03] to-transparent p-7 sm:p-10">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-champagne">
                  Order &amp; enquiries
                </p>
                <p className="mt-5 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-tight font-extrabold tracking-[-0.03em]">
                  One message to {STORE_CONFIG.BRAND_MARK}.
                </p>
                <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-smoke">
                  Tell us the style and size you want, or ask for a
                  recommendation. We reply on WhatsApp.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic strength={0.2}>
                  <a
                    href={`${SELLER_WHATSAPP_LINK}?text=${encodeURIComponent(MESSAGE)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-14 max-w-full items-center gap-2 bg-electric px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-champagne hover:text-obsidian"
                  >
                    <MessageCircle size={15} />
                    Message us on WhatsApp
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </Magnetic>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.18em] text-smoke/60">
                {STORE_CONFIG.BRAND_TAGLINE}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
