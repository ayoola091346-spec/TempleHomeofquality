import { Quote } from 'lucide-react'
import { Eyebrow, Reveal } from '../ui/Reveal'

/**
 * Clearly-labelled demonstration reviews. These are not real customer
 * feedback and the section states that in the UI.
 */
const SAMPLES = [
  {
    quote:
      'I knew exactly which pair I wanted and ordering through WhatsApp was simple. The size I picked was confirmed before I paid.',
    tag: 'Sample review · demo content',
  },
  {
    quote:
      'The high-tops look even better in person. I liked being able to browse by category instead of scrolling through everything.',
    tag: 'Sample review · demo content',
  },
  {
    quote:
      'Good place to find clean everyday sneakers. The WhatsApp chat made it easy to ask about the pair I was interested in.',
    tag: 'Sample review · demo content',
  },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-obsidian py-20 lg:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow index="07">Customer words</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
              What shoppers could say
            </h2>
          </div>
          <span className="demo-tag">
            <span className="size-1 rounded-full bg-champagne" />
            Demonstration content
          </span>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {SAMPLES.map((item, index) => (
            <Reveal
              key={item.quote}
              delay={index * 0.08}
              className="flex h-full flex-col justify-between border border-white/10 bg-white/[0.02] p-6 sm:p-7"
            >
              <div>
                <Quote size={18} className="text-electric/70" />
                <p className="mt-5 text-[13.5px] leading-relaxed text-alabaster/80">
                  “{item.quote}”
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/12 font-mono text-[10px] text-smoke">
                  {index + 1}
                </span>
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-smoke">
                  {item.tag}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-smoke/60">
          Sample quotes for this presentation — replace with genuine customer
          reviews before launch.
        </p>
      </div>
    </section>
  )
}
