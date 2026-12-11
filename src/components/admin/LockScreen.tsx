import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader2, Lock, ShieldAlert } from 'lucide-react'
import { IS_BACKEND_LIVE, STORE_CONFIG } from '../../config/storeConfig'
import { verifyOwnerPassword } from '../../lib/api'
import { Button } from '../ui/Button'

interface LockScreenProps {
  title: string
  subtitle: string
  onUnlock: (password: string) => void
}

/**
 * Every visit to /admin or /receipt passes through here. The password
 * lives in component state only — no storage, no cookies, no context —
 * and is verified by Apps Script, never against a bundled secret.
 */
export function LockScreen({ title, subtitle, onUnlock }: LockScreenProps) {
  const [password, setPassword] = useState('')
  const [reveal, setReveal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [shake, setShake] = useState(0)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (loading) return

    if (!IS_BACKEND_LIVE) {
      setError('No backend connected — add the Apps Script URL to .env.')
      setShake((count) => count + 1)
      return
    }

    setLoading(true)
    setError(null)

    const result = await verifyOwnerPassword(password)
    setLoading(false)

    if (result.success) {
      onUnlock(password)
      return
    }

    setError(result.message ?? 'Incorrect password. Try again.')
    setShake((count) => count + 1)
    setPassword('')
  }

  return (
    <div className="grain relative flex min-h-dvh items-center justify-center bg-obsidian px-5 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(20,121,209,0.12),transparent_70%)] blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-sm"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="grid size-11 place-items-center rounded-full border border-champagne/30 bg-champagne/5">
            <Lock size={16} className="text-champagne" />
          </span>
          <p className="mt-5 font-display text-[13px] font-extrabold tracking-[0.26em] uppercase">
            {STORE_CONFIG.BRAND_NAME}
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight">
            {title}
          </h1>
          <p className="mt-2 max-w-[30ch] text-[12px] leading-relaxed text-smoke">
            {subtitle}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <motion.div
            key={shake}
            animate={shake ? { x: [0, -7, 7, -4, 4, 0] } : undefined}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <input
              type={reveal ? 'text' : 'password'}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError(null)
              }}
              placeholder="Owner password"
              autoFocus
              autoComplete="off"
              className="field pr-11"
              aria-label="Owner password"
              aria-invalid={Boolean(error)}
            />
            <button
              type="button"
              onClick={() => setReveal((value) => !value)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-smoke transition-colors hover:text-alabaster"
              aria-label={reveal ? 'Hide password' : 'Show password'}
            >
              {reveal ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </motion.div>

          {error && (
            <p className="flex items-start gap-1.5 font-mono text-[10px] leading-relaxed text-red-400">
              <ShieldAlert size={11} className="mt-0.5 shrink-0" />
              {error}
            </p>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? <Loader2 size={14} className="animate-spin" /> : null}
            {loading ? 'Verifying…' : 'Unlock'}
          </Button>
        </form>

        <p className="mt-6 text-center font-mono text-[9px] leading-relaxed tracking-[0.14em] text-smoke/60">
          Verified on the server · Nothing is stored in this browser
        </p>
      </motion.div>
    </div>
  )
}
