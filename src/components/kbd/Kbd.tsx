import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface KbdProps extends ComponentPropsWithoutRef<'kbd'> {
  /**
   * Atajo escrito como texto: `'⌘K'`, `'Ctrl+Shift+P'`, `'Esc'`.
   *
   * Se parte por `+` y cada tecla se dibuja en su propia cápsula. Pasar el
   * atajo entero en vez de una tecla por elemento evita que cada llamador
   * decida distinto cómo separar (`+`, `·`, un espacio).
   */
  children: string
}

/**
 * Tecla o combinación de teclas.
 *
 * ─── Por qué el borde inferior es más grueso ─────────────────────────────────
 * 2px abajo contra 1px alrededor es lo que hace que se lea como una tecla y no
 * como un badge. Es la única pista de que es algo que se PRESIONA; sin ella,
 * `⌘K` en una cápsula gris se confunde con una etiqueta de estado.
 *
 * ─── Por qué monoespaciada ───────────────────────────────────────────────────
 * Las teclas se comparan en vertical dentro de un menú. Con ancho variable,
 * `⌘K` y `⌘⇧P` no alinean y la columna de atajos se ve rota.
 *
 * El separador `+` va aparte y `aria-hidden`: leído tecla por tecla no aporta,
 * y el elemento `<kbd>` de cada tecla ya se anuncia como tal.
 */
export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd(
  { children, className = '', ...props },
  ref,
) {
  const keys = children
    .split('+')
    .map((k) => k.trim())
    .filter(Boolean)

  return (
    <kbd ref={ref} className={cx('inline-flex items-center gap-1', className)} {...props}>
      {keys.map((key, index) => (
        <span key={`${key}-${index}`} className="inline-flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden="true" className="text-fg-subtle">
              +
            </span>
          )}
          <span
            className={cx(
              'inline-flex min-w-[22px] items-center justify-center rounded-sm px-1.5',
              'h-[22px] border border-b-2 border-line bg-surface-sunken',
              'font-mono text-[11px] leading-none font-semibold text-fg',
            )}
          >
            {key}
          </span>
        </span>
      ))}
    </kbd>
  )
})
