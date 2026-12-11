import { ButtonLink } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-obsidian px-6 pt-20 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-champagne">
        404
      </p>
      <h1 className="font-display text-4xl font-extrabold tracking-tight">
        This page took a wrong turn
      </h1>
      <p className="max-w-sm text-[13px] leading-relaxed text-smoke">
        The link may be broken, or the pair is no longer listed. The collection
        is still where you left it.
      </p>
      <ButtonLink to="/shop">Back to the collection</ButtonLink>
    </div>
  )
}
