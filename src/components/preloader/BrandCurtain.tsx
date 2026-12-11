import { AnimatePresence, motion } from 'framer-motion'
import { STORE_CONFIG } from '../../config/storeConfig'

const EASE = [0.76, 0, 0.24, 1] as const

/**
 * Obsidian curtain held for ~1.2s while the catalog and imagery warm up.
 * Exits upward in one clean sweep, revealing the hero already composed.
 */
export function BrandCurtain({ visible }: { visible: boolean }) {
  const letters = STORE_CONFIG.BRAND_MARK.split('')

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="grain absolute inset-0 opacity-60" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="flex overflow-hidden">
              {letters.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.08 + index * 0.045,
                    ease: EASE,
                  }}
                  className="font-display text-[16vw] leading-none font-extrabold tracking-[0.08em] text-alabaster uppercase sm:text-6xl"
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-mono text-[9px] uppercase tracking-[0.3em] text-smoke"
            >
              {STORE_CONFIG.BRAND_TAGLINE}
            </motion.p>

            <div className="mt-2 h-px w-40 overflow-hidden bg-white/12">
              <motion.div
                className="h-full bg-electric"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.15, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="absolute bottom-8 font-mono text-[9px] uppercase tracking-[0.3em] text-smoke"
          >
            Epe, Lagos · Nigeria
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
