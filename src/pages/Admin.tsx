import { useState } from 'react'
import { LogOut, RefreshCw } from 'lucide-react'
import { InventoryTable } from '../components/admin/InventoryTable'
import { LockScreen } from '../components/admin/LockScreen'
import { ProductForm } from '../components/admin/ProductForm'
import { useStore } from '../context/StoreContext'
import { cn } from '../lib/format'

export function AdminPage() {
  const {
    products,
    addProductToCatalog,
    replaceProduct,
    refreshCatalog,
    pushToast,
  } = useStore()

  // Per-visit only. Unmounting this route discards it.
  const [password, setPassword] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  if (!password) {
    return (
      <LockScreen
        title="Owner access"
        subtitle="Manage the sneaker catalogue and publish new pairs. Nothing is remembered — you'll be asked again next visit."
        onUnlock={setPassword}
      />
    )
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await refreshCatalog()
    setRefreshing(false)
    pushToast('Catalogue refreshed from the sheet', 'info')
  }

  return (
    <div className="min-h-dvh bg-obsidian pt-20 pb-20 sm:pt-24">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-champagne">
              Owner dashboard
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
              Sneaker catalogue
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={refreshing}
              className="inline-flex items-center gap-2 border border-white/12 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-alabaster/75 transition-colors hover:border-white/30 hover:text-alabaster"
            >
              <RefreshCw
                size={12}
                className={cn(refreshing && 'animate-spin')}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setPassword(null)}
              className="inline-flex items-center gap-2 border border-white/12 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-alabaster/75 transition-colors hover:border-red-400/50 hover:text-red-300"
            >
              <LogOut size={12} />
              Lock
            </button>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <ProductForm
            password={password}
            onCreated={(product) => {
              addProductToCatalog(product)
              pushToast(`${product.name} published`, 'success')
            }}
          />

          <InventoryTable
            password={password}
            products={products}
            onUpdated={(product) => {
              replaceProduct(product)
              pushToast(
                `${product.name} marked ${product.inStock ? 'in stock' : 'sold out'}`,
                'info',
              )
            }}
            onError={(message) => pushToast(message, 'error')}
          />
        </div>

        <p className="mt-8 border-t border-white/10 pt-5 font-mono text-[9px] leading-relaxed tracking-[0.14em] text-smoke/60">
          Inventory is managed by availability only — no deletion. Rows are
          appended to the Products sheet in Google Sheets.
        </p>
      </div>
    </div>
  )
}
