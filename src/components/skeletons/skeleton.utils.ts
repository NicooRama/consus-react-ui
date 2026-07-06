/**
 * Coerce a numeric or numeric-string dimension to a `px` string, leaving
 * already-unit-qualified strings (e.g. `'40px'`, `'50%'`) untouched.
 */
export const toDimension = (value: string | number): string => {
  if (typeof value === 'number' || !isNaN(Number(value))) return `${value}px`
  return value
}
