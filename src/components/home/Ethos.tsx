import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { STORE_CONFIG } from '../../config/storeConfig'
import { onImageError } from '../../lib/preload'
import { Eyebrow, Reveal, SplitWords } from '../ui/Reveal'

const IMAGES = {
  tall: '/images/sneakers/court-legacy-mono.jpg',
  square: '/images/sneakers/halo-chunky.jpg',
  wide: '/images/sneakers/retro-bowl.jpg',
}

export function Ethos() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const slow = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const fast = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const drift = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])

  return (
    <section
      id="about-temple"
      ref={ref}
      className="relative scroll-mt-24 overflow-hidden bg-alabaster text-obsidian"
    >
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* copy */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow index="04" tone="light">
              About Temple
            </Eyebrow>

            <h2 className="mt-7 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.92] font-extrabold tracking-[-0.035em]">
              <SplitWords text="Where style" />
              <span className="block text-obsidian/45">
                <SplitWords text="meets power." delay={0.12} />
              </span>
            </h2>

            <Reveal delay={0.2} className="mt-8 max-w-md space-y-5">
              <p className="text-[15px] leading-relaxed text-obsidian/70">
                Welcome to {STORE_CONFIG.BRAND_NAME}, where style meets power.
                We believe that the right pair of sneakers does more than
                complete an outfit; it gives you the confidence to express your
                style.
              </p>
              <p className="text-[15px] leading-relaxed text-obsidian/70">
                Explore footwear styles chosen to complement your everyday look
                — from clean court classics to bold high-tops and cushioned
                runners. Find a pair that feels like you.
              </p>
            </Reveal>

            <Reveal delay={0.3} className="mt-10 grid grid-cols-3 gap-4 border-t border-obsidian/12 pt-6">
              {[
                ['Quality', 'Chosen with care'],
                ['Comfort', 'For everyday wear'],
                ['Confidence', 'Style that shows'],
              ].map(([label, detail]) => (
                <div key={label}>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-obsidian/45">
                    {label}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-obsidian/60">
                    {detail}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.35}>
              <Link
                to="/about"
                className="group mt-8 inline-flex items-center gap-2 border-b border-obsidian/25 pb-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-obsidian/75 transition-colors hover:border-electric hover:text-electric"
              >
                Read the Temple story
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Reveal>
          </div>

          {/* editorial collage */}
          <div className="relative">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              <motion.figure
                style={{ y: slow }}
                className="relative col-span-7 aspect-[3/4] overflow-hidden bg-bone"
              >
                <img
                  src={IMAGES.tall}
                  alt="Clean white court sneaker from Temple"
                  onError={onImageError}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 font-mono text-[8px] uppercase tracking-[0.22em] text-obsidian/70">
                  Court classics
                </figcaption>
              </motion.figure>

              <div className="col-span-5 flex flex-col gap-4 sm:gap-5">
                <motion.figure
                  style={{ y: fast }}
                  className="relative aspect-square overflow-hidden bg-bone"
                >
                  <img
                    src={IMAGES.square}
                    alt="Chunky cream lifestyle sneaker"
                    onError={onImageError}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </motion.figure>

                <motion.figure
                  style={{ y: drift }}
                  className="relative aspect-[4/5] overflow-hidden bg-bone"
                >
                  <img
                    src={IMAGES.wide}
                    alt="Retro suede trainer in maroon and cream"
                    onError={onImageError}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </motion.figure>
              </div>
            </div>

            <Reveal delay={0.15} className="mt-6 flex items-start justify-between gap-6 border-t border-obsidian/12 pt-4">
              <p className="max-w-[34ch] text-[11px] leading-relaxed text-obsidian/55">
                Style, comfort and confidence in one pair. Message us on
                WhatsApp and we'll help you find your size.
              </p>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.24em] text-obsidian/40">
                Temple · Epe
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
