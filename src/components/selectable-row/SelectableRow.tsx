import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type SelectableRowSize = 'sm' | 'md'

export interface SelectableRowProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'onChange' | 'children'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  /**
   * Qué se está marcando. Es el nombre accesible del control.
   *
   * Se pide aparte del contenido visual porque el contenido suele ser una
   * tarjeta entera — imagen, precios, metadatos — y concatenar todo eso en el
   * nombre del checkbox lo vuelve ilegible al escucharlo.
   */
  label: string
  children?: ReactNode
  size?: SelectableRowSize
}

const BOX: Record<SelectableRowSize, string> = { sm: 'size-6 rounded-lg', md: 'size-[26px] rounded-[9px]' }
const TICK: Record<SelectableRowSize, number> = { sm: 13, md: 14 }

/**
 * Marca de "conseguido" para un ítem de una colección.
 *
 * ─── Contra `Checkbox` ───────────────────────────────────────────────────────
 * `Checkbox` es un control de formulario: vive junto a su etiqueta y se envía.
 * Este marca un ítem de una lista larga que se recorre marcando — inventario,
 * checklist, colección. Cambia lo que importa: el objetivo es grande porque se
 * toca cientos de veces seguidas, y el estado marcado ATENÚA la fila entera en
 * vez de resaltarla, porque lo que queda por hacer es lo que hay que ver.
 *
 * ─── Por qué se atenúa y no se tacha ─────────────────────────────────────────
 * Tachar entierra el contenido justo cuando el usuario todavía quiere leerlo
 * para confirmar. La opacidad lo manda al fondo sin borrarlo, y el borde verde
 * más el tilde dicen el estado sin depender de la opacidad — que no es una
 * señal accesible por sí sola.
 */
export const SelectableRow = forwardRef<HTMLButtonElement, SelectableRowProps>(
  function SelectableRow(
    { checked, onCheckedChange, label, children, size = 'md', className = '', ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onCheckedChange(!checked)}
        className={cx(
          'flex w-full cursor-pointer items-center gap-2.5 rounded-lg border bg-surface p-2.5 text-left',
          'transition-[opacity,border-color] duration-[var(--consus-dur-fast)]',
          checked ? 'border-success-line opacity-70' : 'border-line-muted opacity-100',
          className,
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={cx(
            'flex flex-none items-center justify-center border-2 bg-surface',
            BOX[size],
            checked ? 'border-success-solid bg-success-solid' : 'border-line-strong',
          )}
        >
          {checked && (
            <svg
              width={TICK[size]}
              height={TICK[size]}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-fg-on-success-solid"
            >
              <path d="M4 12.5l5.2 5.2L20 7" />
            </svg>
          )}
        </span>
        {children}
      </button>
    )
  },
)
