import { useRef } from 'react'
import type {
  ButtonHTMLAttributes,
  ComponentPropsWithoutRef,
  ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import { motion, useSpring } from 'framer-motion'
import { cn } from '../../lib/format'

type Variant = 'primary' | 'outline' | 'ghost' | 'light' | 'dark'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden font-body font-semibold tracking-[0.02em] transition-colors duration-300 select-none disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian'

const variants: Record<Variant, string> = {
  primary:
    'bg-champagne text-obsidian hover:bg-champagne-soft shadow-[0_10px_40px_-12px_rgba(20,121,209,0.55)]',
  outline:
    'border border-white/18 text-alabaster hover:border-champagne/70 hover:text-champagne',
  ghost: 'text-alabaster/80 hover:text-champagne',
  light:
    'bg-alabaster text-obsidian hover:bg-white shadow-[0_10px_40px_-18px_rgba(0,0,0,0.5)]',
  dark: 'bg-obsidian text-alabaster hover:bg-graphite',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[11px] uppercase tracking-[0.18em]',
  md: 'h-12 px-6 text-[12px] uppercase tracking-[0.18em]',
  lg: 'h-14 px-8 text-[12px] uppercase tracking-[0.2em]',
}

export function buttonClass(
  variant: Variant = 'primary',
  size: Size = 'md',
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className)
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonClass(variant, size, className)}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  )
}

interface ButtonLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </Link>
  )
}

/**
 * Pulls slightly toward the cursor — the subtle "expensive" feel.
 * Wraps any child; translate only, so text stays crisp.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className,
}: {
  children: ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 })

  const handleMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * strength)
    y.set((event.clientY - rect.top - rect.height / 2) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      ref={ref}
      style={{ x, y, display: 'inline-flex' }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={className}
    >
      {children}
    </motion.span>
  )
}
