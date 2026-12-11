import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/format'

const EASE = [0.16, 1, 0.3, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** Editorial headline that assembles word by word. */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.055,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const words = text.split(' ')

  return (
    <span className={cn('inline', className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{
              duration: 0.9,
              delay: delay + index * stagger,
              ease: EASE,
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/** Small numbered eyebrow: "01 — Ethos" */
export function Eyebrow({
  index,
  children,
  className,
  tone = 'dark',
}: {
  index?: string
  children: ReactNode
  className?: string
  tone?: 'dark' | 'light'
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em]',
        tone === 'dark' ? 'text-smoke' : 'text-obsidian/50',
        className,
      )}
    >
      {index && <span className="text-champagne">{index}</span>}
      <span
        className={cn(
          'h-px w-8',
          tone === 'dark' ? 'bg-white/20' : 'bg-obsidian/20',
        )}
      />
      <span>{children}</span>
    </div>
  )
}
