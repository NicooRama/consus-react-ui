import { useEffect, useState } from 'react'

/**
 * Lee el valor COMPUTADO de un token para el modo activo en este momento.
 *
 * ─── Para qué existe ─────────────────────────────────────────────────────────
 * Es la contrapartida necesaria de haber movido los colores a CSS custom
 * properties. Todo lo que no sea CSS necesita un color real, no un `var()`:
 * charts (Recharts, Chart.js), `<canvas>`, `<meta name="theme-color">`, generación
 * de PDFs, exportación de imágenes.
 *
 * Sin esto, el caso que aparece siempre es un dashboard cuyos gráficos quedan
 * con los colores del modo claro al pasar la app a oscuro.
 *
 * ─── Nombre del token ────────────────────────────────────────────────────────
 * Se pasa SIN el prefijo `--consus-`:
 *
 *     resolveToken('bg-brand-solid')   // '#1f6fd6' en claro, '#357edb' en oscuro
 *     resolveToken('fg-default')
 */
export const resolveToken = (token: string, element?: Element): string => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return ''
  const target = element ?? document.documentElement
  return window.getComputedStyle(target).getPropertyValue(`--consus-${token}`).trim()
}

/**
 * Igual que `resolveToken`, pero reactivo: recalcula cuando cambia el modo, sea
 * por elección del usuario (`data-theme`) o por preferencia del sistema.
 *
 *     const barColor = useTokenValue('bg-brand-solid')
 *     <Bar fill={barColor} />
 */
export const useTokenValue = (token: string, element?: Element): string => {
  const [value, setValue] = useState(() => resolveToken(token, element))

  useEffect(() => {
    if (typeof window === 'undefined') return
    const update = () => setValue(resolveToken(token, element))

    // El valor se lee del CSS ya computado, así que hay que esperar a que el
    // navegador aplique el cambio de atributo antes de volver a medir.
    const schedule = () => requestAnimationFrame(update)

    const observer = new MutationObserver(schedule)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', schedule)

    // Primera lectura tras montar: en SSR el estado inicial vino vacío.
    schedule()

    return () => {
      observer.disconnect()
      mq.removeEventListener('change', schedule)
    }
  }, [token, element])

  return value
}
