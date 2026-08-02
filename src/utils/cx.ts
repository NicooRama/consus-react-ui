/**
 * Une class names, descartando todo lo que no sea un string con contenido.
 *
 * Equivale a `clsx` para el uso que le da esta librería, sin agregar una
 * dependencia al bundle del consumidor.
 *
 *     cx('base', isActive && 'active', className)
 *
 * Acepta `unknown` a propósito: el patrón `cond && 'clase'` con un `cond` que es
 * `ReactNode` puede evaluar a `0` o `''`, y un tipo más estrecho obligaría a
 * escribir `!!cond &&` en cada llamada. Se filtra por tipo en runtime.
 */
export const cx = (...parts: unknown[]): string =>
  parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join(' ')
