import type { ConsusTheme } from '../theme.interface'
import type { Spacing } from '../../utils/types'

/**
 * Turn a spacing token / number / CSS length into a concrete CSS measure.
 * - `"sm"`        → `"8px"` (looked up on `theme.spacing`)
 * - `"sm md"`     → `"8px 12px"`
 * - `16`          → `"16px"`
 * - `"50%"` / any → returned as-is
 */
export function parseMeasure(
  theme: ConsusTheme,
  measure: Spacing | string | number | undefined,
): string | number {
  if (measure !== 0 && !measure) return 0

  if (!isNaN(Number(measure))) return `${measure}px`

  const value = String(measure)
  if (value.includes('%')) return value

  if (!value.includes(' ')) {
    return `${theme.spacing[value as Spacing]}px`
  }

  return value
    .split(' ')
    .map((m) => `${theme.spacing[m as Spacing]}px`)
    .join(' ')
}
