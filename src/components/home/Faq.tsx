import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { STORE_CONFIG } from '../../config/storeConfig'
import { cn } from '../../lib/format'
import { Eyebrow, Reveal } from '../ui/Reveal'

const QUESTIONS = [
  {
    q: 'How do I order a pair?',
    a: 'Open any sneaker, select your EU size and tap “Order on WhatsApp”. Your message reaches us with the product name already filled in, and we confirm availability, price and delivery with you in the chat.',
  },
  {
    q: 'Where is Temple Home of Quality Sneakers based?',
    a: `We are located in ${STORE_CONFIG.LOCATION}. Message us on WhatsApp before visiting so we can help with the pair you have in mind.`,
  },
  {
    q: 'How does delivery work?',
    a: 'Delivery options and costs are confirmed with you on WhatsApp before anything is dispatched. Share your location in the chat and we will advise on the available arrangement.',
  },
  {
    q: 'Are the sizes on the website accurate?',
    a: 'Sizes are listed in EU sizing from 38 to 46. If you are between sizes or unsure, send us a message — we will help you choose the best fit for the style you want.',
  },
  {
    q: 'Are the products and prices on this site final?',
    a: 'This is a demonstration storefront built for Temple Home of Quality Sneakers. Product names, prices and sizes shown here are sample content, not confirmed inventory. Message us for the current selection.',
  },
  {
    q: 'Can I ask about a pair that is not shown?',
    a: 'Yes. The catalogue shown here is a sample of the styles the store can carry. Tell us what you are looking for on WhatsApp and we will let you know what is available.',
  },
]

export function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-ink py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow index="08">Questions</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
            Good to know
          </h2>
          <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-smoke">
            Everything about ordering, sizing and getting your pair. Still
            unsure? The WhatsApp chat is the fastest way to reach us.
          </p>
        </Reveal>

        <div className="border-t border-white/10">
          {QUESTIONS.map((item, index) => {
            const isOpen = open === index
            return (
              <div key={item.q} className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                  >
                    <span className="flex items-start gap-4">
                      <span className="mt-0.5 font-mono text-[9px] tracking-[0.2em] text-champagne">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[15px] leading-snug font-semibold tracking-tight text-alabaster sm:text-base">
                        {item.q}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-300',
                        isOpen
                          ? 'border-electric bg-electric text-alabaster'
                          : 'border-white/15 text-smoke group-hover:border-white/35 group-hover:text-alabaster',
                      )}
                    >
                      {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                    </span>
                  </button>
                </h3>

                <div
                  className={cn(
                    'grid transition-[grid-template-rows] duration-400 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pl-8 text-[13px] leading-relaxed text-smoke">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
