import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Info, TriangleAlert, X } from 'lucide-react'
import { fetchProducts } from '../lib/api'
import type { CatalogSource } from '../lib/api'
import { preloadImages } from '../lib/preload'
import { productImages } from '../lib/productImages'
import type { CartItem, Product, Size } from '../types'

const CART_KEY = 'temple.cart.v1'
const CATALOG_KEY = 'temple.catalog.v1'
const CURTAIN_MS = 1200
const CURTAIN_CEILING_MS = 3800

/* ── storage helpers (never throw on private mode / quota) ─────── */

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item?.product?.id) && Boolean(item?.size) && item.quantity > 0,
    )
  } catch {
    return []
  }
}

function readCachedCatalog(): Product[] | null {
  try {
    const raw = sessionStorage.getItem(CATALOG_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length ? (parsed as Product[]) : null
  } catch {
    return null
  }
}

function writeCatalogCache(products: Product[]): void {
  try {
    sessionStorage.setItem(CATALOG_KEY, JSON.stringify(products))
  } catch {
    /* cache is a nicety, not a requirement */
  }
}

/* ── context shape ─────────────────────────────────────────────── */

type ToastTone = 'success' | 'error' | 'info'

interface Toast {
  id: number
  message: string
  tone: ToastTone
}

interface StoreContextValue {
  products: Product[]
  catalogSource: CatalogSource
  isBooting: boolean
  refreshCatalog: () => Promise<void>
  addProductToCatalog: (product: Product) => void
  replaceProduct: (product: Product) => void

  cart: CartItem[]
  bagCount: number
  subtotal: number
  addToBag: (product: Product, size: Size, quantity?: number) => void
  setQuantity: (productId: string, size: Size, quantity: number) => void
  removeFromBag: (productId: string, size: Size) => void
  clearBag: () => void

  cartOpen: boolean
  setCartOpen: (open: boolean) => void

  toasts: Toast[]
  pushToast: (message: string, tone?: ToastTone) => void
  dismissToast: (id: number) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

/* ── provider ──────────────────────────────────────────────────── */

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(
    () => readCachedCatalog() ?? [],
  )
  const [catalogSource, setCatalogSource] = useState<CatalogSource>('mock')
  const [isBooting, setIsBooting] = useState(true)
  const [cart, setCart] = useState<CartItem[]>(() => readCart())
  const [cartOpen, setCartOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  /* Boot: fetch catalog, preload imagery, lift the curtain. */
  useEffect(() => {
    let cancelled = false
    const startedAt = performance.now()

    const ceiling = window.setTimeout(() => {
      if (!cancelled) setIsBooting(false)
    }, CURTAIN_CEILING_MS)

    const run = async () => {
      const result = await fetchProducts()
      if (cancelled) return

      setProducts(result.products)
      setCatalogSource(result.source)
      writeCatalogCache(result.products)

      // Warm every image while the curtain is still up.
      void preloadImages(result.products.flatMap(productImages))

      const elapsed = performance.now() - startedAt
      const wait = Math.max(0, CURTAIN_MS - elapsed)
      window.setTimeout(() => {
        if (!cancelled) setIsBooting(false)
      }, wait)
    }

    void run().catch(() => {
      // Whatever happens, never leave the curtain covering the storefront.
      if (!cancelled) setIsBooting(false)
    })

    return () => {
      cancelled = true
      window.clearTimeout(ceiling)
    }
  }, [])

  /* Persist the bag. */
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      /* ignore quota errors */
    }
  }, [cart])

  const pushToast = useCallback((message: string, tone: ToastTone = 'success') => {
    const id = ++toastId.current
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 3400)
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const refreshCatalog = useCallback(async () => {
    const result = await fetchProducts()
    setProducts(result.products)
    setCatalogSource(result.source)
    writeCatalogCache(result.products)
  }, [])

  const addProductToCatalog = useCallback((product: Product) => {
    setProducts((current) => {
      const next = [product, ...current.filter((item) => item.id !== product.id)]
      writeCatalogCache(next)
      return next
    })
  }, [])

  const replaceProduct = useCallback((product: Product) => {
    setProducts((current) => {
      const next = current.map((item) =>
        item.id === product.id ? product : item,
      )
      writeCatalogCache(next)
      return next
    })
  }, [])

  const addToBag = useCallback(
    (product: Product, size: Size, quantity = 1) => {
      setCart((current) => {
        const index = current.findIndex(
          (item) => item.product.id === product.id && item.size === size,
        )
        if (index === -1) {
          return [...current, { product, size, quantity }]
        }
        const next = [...current]
        next[index] = {
          ...next[index],
          quantity: Math.min(99, next[index].quantity + quantity),
        }
        return next
      })
    },
    [],
  )

  const setQuantity = useCallback(
    (productId: string, size: Size, quantity: number) => {
      setCart((current) =>
        current
          .map((item) =>
            item.product.id === productId && item.size === size
              ? { ...item, quantity: Math.min(99, Math.max(0, quantity)) }
              : item,
          )
          .filter((item) => item.quantity > 0),
      )
    },
    [],
  )

  const removeFromBag = useCallback((productId: string, size: Size) => {
    setCart((current) =>
      current.filter(
        (item) => !(item.product.id === productId && item.size === size),
      ),
    )
  }, [])

  const clearBag = useCallback(() => setCart([]), [])

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  )

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  )

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      catalogSource,
      isBooting,
      refreshCatalog,
      addProductToCatalog,
      replaceProduct,
      cart,
      bagCount,
      subtotal,
      addToBag,
      setQuantity,
      removeFromBag,
      clearBag,
      cartOpen,
      setCartOpen,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      products,
      catalogSource,
      isBooting,
      refreshCatalog,
      addProductToCatalog,
      replaceProduct,
      cart,
      bagCount,
      subtotal,
      addToBag,
      setQuantity,
      removeFromBag,
      clearBag,
      cartOpen,
      toasts,
      pushToast,
      dismissToast,
    ],
  )

  return (
    <StoreContext.Provider value={value}>
      {children}
      <Toaster />
    </StoreContext.Provider>
  )
}

/* ── toasts ────────────────────────────────────────────────────── */

const TONE_ICON = {
  success: Check,
  error: TriangleAlert,
  info: Info,
} as const

function Toaster() {
  const context = useContext(StoreContext)
  if (!context) return null
  const { toasts, dismissToast } = context

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex flex-col items-center gap-2 px-4">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = TONE_ICON[toast.tone]
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="glass pointer-events-auto flex max-w-md items-center gap-3 rounded-full px-4 py-2.5 shadow-2xl shadow-black/40"
            >
              <span
                className={
                  toast.tone === 'error'
                    ? 'text-red-400'
                    : toast.tone === 'info'
                      ? 'text-champagne'
                      : 'text-paid'
                }
              >
                <Icon size={15} strokeWidth={2.2} />
              </span>
              <p className="text-[13px] leading-tight text-alabaster">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="ml-1 grid size-7 shrink-0 place-items-center text-smoke transition-colors hover:text-alabaster"
                aria-label="Dismiss notification"
              >
                <X size={13} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

/* ── hook ──────────────────────────────────────────────────────── */

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used inside <StoreProvider>')
  }
  return context
}
