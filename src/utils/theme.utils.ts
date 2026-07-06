import type { ConsusTheme, ThemeColorIndex } from '../styles/theme.interface'

/**
 * Read a nested value from an object via a dot-path.
 *
 * Typed replacement for the legacy `getIn` helper (which was `any`-typed with a
 * `@ts-ignore`). Used mainly to resolve `ThemeColorIndex` dot-paths against the theme.
 */
export function getIn(object: unknown, keys: string | readonly string[], defaultVal?: unknown): unknown {
  const path = Array.isArray(keys) ? keys : String(keys).split('.')
  let current: unknown = object
  for (const key of path) {
    if (current == null || typeof current !== 'object') return defaultVal
    current = (current as Record<string, unknown>)[key]
  }
  return current === undefined ? defaultVal : current
}

/**
 * Resolve a `ThemeColorIndex` dot-path (e.g. `"primary.normal"`) to its hex value
 * from the theme. Falls back to the raw string so an arbitrary CSS colour still works.
 */
export function resolveColor(theme: ConsusTheme, color: ThemeColorIndex | string): string {
  const resolved = getIn(theme.colors, color)
  return (typeof resolved === 'string' ? resolved : undefined) ?? color
}
