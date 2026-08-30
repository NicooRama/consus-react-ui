import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { swiperScrollBar } from '../../styles/css.utils'

/** Cómo se marca que el chip está prendido. */
export type ChipEmphasis = 'inverse' | 'brand'

export interface ToggleChipProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  label: ReactNode
  selected?: boolean
  /**
   * Lo que va antes de la etiqueta: el logo de la tienda, un punto del color del
   * estado que representa. Decorativo — la etiqueta ya dice qué es.
   */
  leading?: ReactNode
  /** Lo que va después: un tilde en el elegido, una cruz para quitarlo. */
  trailing?: ReactNode
  /**
   * Cuántos hay en esta categoría. Va DENTRO del chip y no en un resumen aparte
   * porque suele ser la pregunta con la que se entra a la pantalla: cuánto me
   * falta, cuántas fallaron.
   */
  count?: number
  emphasis?: ChipEmphasis
  /**
   * Apaga el chip sin seleccionar (gris + translúcido) en vez de solo cambiarle
   * el borde. Es para cuando el `leading` es una imagen a color: con seis logos
   * encendidos al mismo tiempo, cuáles están elegidos deja de leerse.
   */
  dimWhenUnselected?: boolean
}

/**
 * Un filtro que se prende y se apaga.
 *
 * ─── Por qué `aria-pressed` y no `aria-selected` ─────────────────────────────
 * `aria-selected` pertenece a un `listbox`/`tab`, donde el contenedor maneja el
 * foco con las flechas. Una fila de chips que se prenden de a varios, cada uno
 * tabulable, es un conjunto de botones de estado — y el estado de un botón es
 * `aria-pressed`.
 */
export const ToggleChip = forwardRef<HTMLButtonElement, ToggleChipProps>(function ToggleChip(
  {
    label,
    selected = false,
    leading,
    trailing,
    count,
    emphasis = 'inverse',
    dimWhenUnselected = false,
    className = '',
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      className={cx(
        'flex flex-none cursor-pointer items-center gap-sm rounded-full border py-[5px] transition-colors',
        count === undefined ? 'px-md' : 'pl-md pr-sm',
        !selected && 'border-line bg-surface text-fg-muted hover:border-line-strong',
        !selected && dimWhenUnselected && 'opacity-75 grayscale hover:opacity-100',
        selected && emphasis === 'inverse' && 'border-inverse bg-inverse text-fg-inverse',
        selected && emphasis === 'brand' && 'border-brand-line bg-brand-soft text-fg',
        className,
      )}
      {...props}
    >
      {leading}
      <span className={cx('whitespace-nowrap text-xs', selected ? 'font-bold' : 'font-semibold')}>
        {label}
      </span>
      {count !== undefined && (
        <span
          className={cx(
            'rounded-full px-xs py-[1px] text-xxs font-bold',
            /* Sobre el fondo invertido no sirve un token de superficie: el
               contraste depende del modo. Un blanco translúcido aclara el fondo
               que ya tiene, sea cual sea. */
            selected && emphasis === 'inverse' ? 'bg-white/20' : 'bg-canvas',
          )}
        >
          {count}
        </span>
      )}
      {trailing}
    </button>
  )
})

export interface ChipGroupProps extends ComponentPropsWithoutRef<'div'> {
  /** Nombre accesible del grupo. Obligatorio, igual que en `SegmentedControl`. */
  label: string
  /**
   * Debajo del corte mobile la fila deja de envolver y se hace deslizable. Media
   * docena de chips apilados en tres renglones empujan el contenido fuera de la
   * pantalla, que es justo lo que se venía a filtrar.
   */
  scrollOnMobile?: boolean
  children?: ReactNode
}

/** La fila que contiene los chips y le da nombre al conjunto. */
export const ChipGroup = forwardRef<HTMLDivElement, ChipGroupProps>(function ChipGroup(
  { label, scrollOnMobile = false, className = '', children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cx(
        'flex flex-wrap items-center gap-xs',
        /* `flex-wrap` vive en la capa `utilities` y le gana al `nowrap` que trae
           `consus-scroll-x` desde `components`: arriba del corte la fila envuelve
           igual, y solo abajo se comporta como carrusel. */
        scrollOnMobile && cx(swiperScrollBar(), 'max-md:flex-nowrap'),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
})
