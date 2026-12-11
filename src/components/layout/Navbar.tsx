import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react'
import { SELLER_WHATSAPP_LINK, STORE_CONFIG } from '../../config/storeConfig'
import { useStore } from '../../context/StoreContext'
import { cn } from '../../lib/format'
import { Magnetic } from '../ui/Button'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/#categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/#contact' },
]

export function Navbar() {
  const { bagCount, setCartOpen } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-white/10 bg-obsidian/80 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Brand */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5"
            aria-label={`${STORE_CONFIG.BRAND_NAME} — home`}
          >
            <span className="grid size-9 place-items-center bg-electric font-display text-[15px] font-extrabold text-alabaster transition-colors duration-500 group-hover:bg-champagne group-hover:text-obsidian">
              T
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-extrabold tracking-[0.26em] uppercase">
                {STORE_CONFIG.BRAND_MARK}
              </span>
              <span className="mt-1 hidden font-mono text-[7px] tracking-[0.18em] text-smoke uppercase sm:block">
                Home of Quality Sneakers
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 md:flex lg:gap-9">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group relative py-2 font-mono text-[10px] uppercase tracking-[0.24em] transition-colors duration-300',
                    isActive && !link.to.includes('#')
                      ? 'text-champagne'
                      : 'text-alabaster/70 hover:text-alabaster',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute -bottom-0.5 left-0 h-px bg-electric transition-all duration-500',
                        isActive && !link.to.includes('#')
                          ? 'w-full'
                          : 'w-0 group-hover:w-full',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={SELLER_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 bg-electric px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-champagne hover:text-obsidian lg:inline-flex"
            >
              <MessageCircle size={12} />
              Order on WhatsApp
            </a>

            <Magnetic strength={0.15}>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative grid size-11 place-items-center text-alabaster/80 transition-colors hover:text-champagne"
                aria-label={`Open cart, ${bagCount} items`}
              >
                <ShoppingBag size={17} strokeWidth={1.6} />
                <AnimatePresence>
                  {bagCount > 0 && (
                    <motion.span
                      key={bagCount}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                      className="absolute -top-0.5 -right-0.5 grid min-w-[17px] place-items-center rounded-full bg-champagne px-1 font-mono text-[9px] font-bold text-obsidian"
                    >
                      {bagCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center text-alabaster md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-obsidian/97 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-1 px-7">
              {LINKS.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + index * 0.05,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-[clamp(2rem,9vw,2.75rem)] font-bold tracking-tight',
                        isActive && !link.to.includes('#')
                          ? 'text-champagne'
                          : 'text-alabaster',
                      )
                    }
                  >
                    <span className="font-mono text-[10px] text-smoke">
                      0{index + 1}
                    </span>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <motion.a
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.5 }}
                href={SELLER_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 bg-electric px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster"
              >
                <MessageCircle size={14} />
                Order on WhatsApp
              </motion.a>

              <p className="mt-6 text-center font-mono text-[9px] uppercase tracking-[0.24em] text-smoke">
                {STORE_CONFIG.BRAND_TAGLINE} · {STORE_CONFIG.LOCATION}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
