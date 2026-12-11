import { useRef } from 'react'
import type { ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { cn } from '../../lib/format'

interface TiltProps {
  children: ReactNode
  className?: string
  /** Maximum rotation in degrees. */
  max?: number
  /** Layers content in Z so inner elements can float above the surface. */
  lift?: boolean
}

/**
 * 3D perspective tilt following the pointer, spring-smoothed so it
 * settles rather than snapping. Pure transform — no layout thrash.
 */
export function Tilt({ children, className, max = 9, lift = true }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 }
  const rotateX = useSpring(
    useTransform(py, [-0.5, 0.5], [max, -max]),
    springConfig,
  )
  const rotateY = useSpring(
    useTransform(px, [-0.5, 0.5], [-max, max]),
    springConfig,
  )

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: lift ? 'preserve-3d' : undefined,
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
