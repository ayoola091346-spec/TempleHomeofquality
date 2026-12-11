import { cn } from '../../lib/format'

interface MarqueeProps {
  items: string[]
  className?: string
  fast?: boolean
  separator?: string
}

/**
 * Infinite kinetic ticker. The track holds the list twice and slides
 * exactly -50%, so the loop is seamless and never re-mounts.
 */
export function Marquee({
  items,
  className,
  fast = false,
  separator = '✦',
}: MarqueeProps) {
  const track = [...items, ...items]

  return (
    <div
      className={cn(
        'marquee-paused relative flex w-full overflow-hidden border-y border-white/10 bg-obsidian py-4',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-max shrink-0 items-center',
          fast ? 'animate-marquee-fast' : 'animate-marquee',
        )}
      >
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.28em] text-alabaster/70"
          >
            {item}
            <span className="mx-6 text-champagne" aria-hidden>
              {separator}
            </span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-obsidian to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-obsidian to-transparent" />
    </div>
  )
}
