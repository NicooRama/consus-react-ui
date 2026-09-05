import type { ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface SegmentedOption<T extends string> {
  value: T
  label: ReactNode
  /** Nombre accesible cuando `label` es un icono y no texto. */
  'aria-label'?: string
  disabled?: boolean
}

export type SegmentedVariant = 'outline' | 'pill'
export type SegmentedSize = 'sm' | 'md'

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /**
   * Nombre accesible del grupo. Obligatorio: sin esto el lector anuncia tres
   * botones sueltos y nunca dice de qué es la elección.
   */
  label: string
  /**
   * `outline` son botones sueltos, para un ajuste al margen de un encabezado.
   * `pill` es una pista con el seleccionado resaltado adentro, para una elección
   * que cambia lo que se está mirando y merece más peso.
   */
  variant?: SegmentedVariant
  size?: SegmentedSize
  /** Ocupa todo el ancho, repartiendo los segmentos en partes iguales. */
  fullWidth?: boolean
  className?: string
}

const SIZES: Record<SegmentedSize, string> = {
  sm: 'px-sm py-[3px] text-xxs',
  md: 'px-md py-[5px] text-xs',
}

/**
 * Selector único entre pocas opciones excluyentes, todas a la vista.
 *
 * Densidad de una grilla, criterio de orden, modo de armado de un carrito: cosas
 * en las que ver las alternativas cuesta menos que abrir un menú para
 * descubrirlas.
 *
 * ─── Por qué son `<button aria-pressed>` y no radios ─────────────────────────
 * Un grupo de radios es una respuesta que se confirma más tarde, dentro de un
 * formulario. Esto aplica el cambio en el momento del click, que es exactamente
 * lo que un botón de estado comunica. `aria-pressed` es lo que le dice al lector
 * cuál está activo.
 *
 * Con más de cuatro opciones, o cuando las etiquetas son largas, corresponde un
 * `Select`: acá todas compiten por el mismo renglón.
 */
export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  label,
  variant = 'outline',
  size = 'md',
  fullWidth = false,
  className = '',
}: SegmentedControlProps<T>): ReactNode => (
  <div
    role="group"
    aria-label={label}
    className={cx(
      'flex items-center',
      variant === 'outline'
        ? 'gap-xs'
        : 'gap-xs rounded-full border border-line-muted bg-canvas p-[3px]',
      fullWidth && 'w-full',
      className,
    )}
  >
    {options.map((option) => {
      const isSelected = option.value === value
      return (
        <button
          key={option.value}
          type="button"
          aria-pressed={isSelected}
          aria-label={option['aria-label']}
          disabled={option.disabled}
          onClick={() => onChange(option.value)}
          className={cx(
            'cursor-pointer whitespace-nowrap transition-colors',
            'disabled:cursor-default disabled:text-fg-disabled',
            SIZES[size],
            fullWidth && 'flex-1',
            variant === 'outline' && 'rounded-md border',
            variant === 'outline' &&
              (isSelected
                ? 'border-inverse bg-inverse font-bold text-fg-inverse'
                : 'border-line bg-surface font-semibold text-fg-muted hover:border-line-strong'),
            variant === 'pill' && 'rounded-full border-none',
            variant === 'pill' &&
              (isSelected
                ? 'bg-brand-solid font-bold text-fg-on-brand-solid'
                : 'bg-transparent font-semibold text-fg-muted hover:text-fg'),
          )}
        >
          {option.label}
        </button>
      )
    })}
  </div>
)
