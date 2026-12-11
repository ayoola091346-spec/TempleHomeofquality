import type { ReactNode } from 'react'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Ruler,
  ShoppingBag,
} from 'lucide-react'
import {
  SELLER_WHATSAPP_LINK,
  STORE_CONFIG,
} from '../config/storeConfig'
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
} from '../components/ui/BrandIcons'
import { prettyPhone } from '../lib/format'
import { onImageError } from '../lib/preload'
import { Eyebrow, Reveal, SplitWords } from '../components/ui/Reveal'
import { ButtonLink, Magnetic } from '../components/ui/Button'

const SIZE_GUIDE = [
  { eu: '38', uk: '5', us: '6', cm: '24.0' },
  { eu: '39', uk: '6', us: '6.5 – 7', cm: '24.7' },
  { eu: '40', uk: '6.5 – 7', us: '7.5', cm: '25.4' },
  { eu: '41', uk: '7.5', us: '8', cm: '26.0' },
  { eu: '42', uk: '8', us: '8.5', cm: '26.7' },
  { eu: '43', uk: '9', us: '9.5', cm: '27.3' },
  { eu: '44', uk: '9.5', us: '10', cm: '28.0' },
  { eu: '45', uk: '10.5', us: '11', cm: '28.6' },
  { eu: '46', uk: '11', us: '12', cm: '29.3' },
]

const HOW_TO_ORDER = [
  {
    icon: ShoppingBag,
    title: 'Browse the collection',
    lines: [
      'Filter by category, search a style or pick your EU size.',
      'Open any pair to see its details and available sizes.',
      'Sample prices are shown in Naira for this demonstration.',
    ],
  },
  {
    icon: MessageCircle,
    title: 'Ask on WhatsApp',
    lines: [
      'Tap “Order on WhatsApp” on the pair you like.',
      'Your message already includes the product name and size.',
      'We confirm availability, price and delivery in the chat.',
    ],
  },
]

export function AboutPage() {
  const dev = STORE_CONFIG.DEVELOPER_INFO

  return (
    <div className="bg-obsidian">
      {/* hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div
          aria-hidden
          className="blue-bloom pointer-events-none absolute top-0 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full blur-2xl"
        />
        <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <Eyebrow index="01">About Temple</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.9] font-extrabold tracking-[-0.045em]">
            <SplitWords text="Where style" />
            <span className="block text-transparent [-webkit-text-stroke:1.2px_rgba(63,151,224,0.85)]">
              <SplitWords text="meets power." delay={0.12} />
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-smoke">
            {STORE_CONFIG.BRAND_TAGLINE} — quality sneakers selected for
            comfort, confidence and everyday style.
          </p>
        </div>
      </section>

      {/* story */}
      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-24">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <img
                src="/images/sneakers/court-icon.jpg"
                alt="White leather court sneaker with electric blue heel detail"
                loading="lazy"
                onError={onImageError}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
              <p className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.24em] text-alabaster/80">
                The collection — {STORE_CONFIG.LOCATION}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col justify-center">
            <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
              The right pair does more than finish the outfit.
            </h2>
            <div className="mt-6 space-y-5 text-[14px] leading-relaxed text-smoke">
              <p>
                Welcome to {STORE_CONFIG.BRAND_NAME}, where style meets power.
                We believe that the right pair of sneakers does more than
                complete an outfit; it gives you the confidence to express your
                style.
              </p>
              <p>
                Explore footwear styles designed to complement your everyday
                look — clean court sneakers, comfortable runners, statement
                high-tops and relaxed lifestyle pairs. Take your time, compare
                a few styles, and choose the pair that matches your personality.
              </p>
              <p className="text-alabaster/70">
                {STORE_CONFIG.BRAND_DESCRIPTION}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={SELLER_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-electric px-6 py-3.5 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-champagne hover:text-obsidian"
              >
                <MessageCircle size={13} />
                Chat with us on WhatsApp
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-smoke">
                <MapPin size={12} className="text-champagne" />
                {STORE_CONFIG.LOCATION}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* size guide */}
      <section className="border-t border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-champagne">
                <Ruler size={12} />
                Size guide
              </span>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-none font-extrabold tracking-[-0.03em]">
                Find your fit
              </h2>
            </div>
            <p className="max-w-sm text-[12px] leading-relaxed text-smoke">
              Sizes are listed in EU sizing. This is an illustrative conversion
              table — message us on WhatsApp if you are between sizes and
              we&rsquo;ll help you choose.
            </p>
          </Reveal>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead>
                <tr className="border-y border-white/12">
                  {['EU', 'UK', 'US', 'Foot length (cm)'].map((heading) => (
                    <th
                      key={heading}
                      className="px-4 py-3 font-mono text-[9px] font-normal uppercase tracking-[0.22em] text-smoke"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((row) => (
                  <tr
                    key={row.eu}
                    className="border-b border-white/8 transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-4 py-3.5 font-mono text-[12px] text-champagne">
                      {row.eu}
                    </td>
                    <td className="px-4 py-3.5 text-[12px] text-alabaster/75">
                      {row.uk}
                    </td>
                    <td className="px-4 py-3.5 text-[12px] text-alabaster/75">
                      {row.us}
                    </td>
                    <td className="px-4 py-3.5 text-[12px] text-alabaster/75">
                      {row.cm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* how to order */}
      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          {HOW_TO_ORDER.map((block, index) => {
            const Icon = block.icon
            return (
              <Reveal key={block.title} delay={index * 0.1}>
                <div className="flex items-center gap-2.5">
                  <Icon size={15} className="text-champagne" />
                  <h2 className="font-display text-xl font-bold tracking-tight">
                    {block.title}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {block.lines.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-[13px] leading-relaxed text-smoke"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-champagne/60" />
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* developer credit */}
      <section className="border-t border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-smoke">
              Website presented by
            </p>

            <div className="relative mt-6 overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent p-6 sm:p-10">
              <div
                aria-hidden
                className="blue-bloom pointer-events-none absolute -top-24 -right-24 size-64 rounded-full blur-2xl"
              />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-none font-extrabold tracking-[-0.035em]">
                    {dev.name}
                  </h2>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-champagne">
                    {dev.role}
                  </p>
                  <p className="mt-4 text-[13px] leading-relaxed text-smoke">
                    {dev.bio}
                  </p>
                </div>

                <div className="flex gap-2">
                  <SocialButton
                    href={dev.whatsapp}
                    label="WhatsApp"
                    icon={<MessageCircle size={15} strokeWidth={1.7} />}
                  />
                  <SocialButton
                    href={dev.email ? `mailto:${dev.email}` : ''}
                    label="Email"
                    icon={<Mail size={15} strokeWidth={1.7} />}
                  />
                  <SocialButton
                    href={dev.github}
                    label="GitHub"
                    icon={<GitHubIcon size={15} />}
                  />
                  <SocialButton
                    href={dev.facebook}
                    label="Facebook"
                    icon={<FacebookIcon size={15} />}
                  />
                  <SocialButton
                    href={dev.instagram}
                    label="Instagram"
                    icon={<InstagramIcon size={15} />}
                  />
                </div>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke/70">
                  A personalised website demo
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke/50">
                  Built for {STORE_CONFIG.BRAND_NAME}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <p className="max-w-md font-display text-xl leading-snug font-bold tracking-tight text-balance">
              Ready to see the collection? The WhatsApp chat is one tap away.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/shop" variant="light">
                Browse the collection
                <ArrowUpRight size={14} />
              </ButtonLink>
              <a
                href={SELLER_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 border border-white/18 px-6 font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors hover:border-electric hover:text-champagne"
              >
                <MessageCircle size={13} />
                {prettyPhone(STORE_CONFIG.SELLER_WHATSAPP_NUMBER)}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

function SocialButton({
  href,
  icon,
  label,
}: {
  href: string
  icon: ReactNode
  label: string
}) {
  if (!href) return null

  return (
    <Magnetic strength={0.25}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="grid size-11 place-items-center border border-white/15 text-alabaster/75 transition-all duration-300 hover:border-electric hover:bg-electric hover:text-alabaster"
      >
        {icon}
      </a>
    </Magnetic>
  )
}
