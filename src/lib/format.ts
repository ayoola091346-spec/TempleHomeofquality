/** Formatting helpers shared across the storefront. */

/** ₦45,000 */
export const formatNaira = (value: number): string =>
  `₦${Math.round(Number.isFinite(value) ? value : 0).toLocaleString('en-NG')}`

/** Tiny classname joiner — no dependency needed. */
export const cn = (
  ...classes: Array<string | false | null | undefined>
): string => classes.filter(Boolean).join(' ')

/** "Classic Low-Top" → "classic-low-top" */
export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** 2348012345678 → +234 801 234 5678 */
export const prettyPhone = (digits: string): string => {
  const d = digits.replace(/[^\d]/g, '')
  if (d.length < 11) return d
  return `+${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}`
}
