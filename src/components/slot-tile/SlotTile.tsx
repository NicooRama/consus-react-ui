import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type SlotTileCaptionTone = 'muted' | 'success'

export interface SlotTileProps extends ComponentPropsWithoutRef<'button'> {
  /** El horario: "15:00 a 18:00". */
  label: ReactNode
  /** Lo que cuesta o por qué no está: "$3.990", "Envío gratis", "Sin cupo". */
  caption?: ReactNode
  /** `success` para lo que conviene destacar, como un envío gratis. */
  captionTone?: SlotTileCaptionTone
  selected?: boolean
}

/**
 * Una franja horaria para elegir: el horario y, debajo, lo que cuesta.
 *
 * Una franja sin cupo se muestra igual, deshabilitada y con borde punteado, en vez
 * de esconderse: saber que a la tarde ya no hay lugar es información, y una
 * grilla a la que le faltan horarios se lee como un error.
 */
export const SlotTile = forwardRef<HTMLButtonElement, SlotTileProps>(function SlotTile(
  { label, caption, captionTone = 'muted', selected = false, disabled, className = '', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      className={cx(
        'flex min-h-[56px] flex-col gap-[2px] rounded-md border px-md py-sm text-left',
        'transition-[border-color,background-color,box-shadow] duration-[var(--consus-dur-fast)]',
        disabled && 'cursor-not-allowed border-dashed border-line bg-surface-sunken text-fg-disabled',
        !disabled && selected && 'cursor-pointer border-brand-solid bg-brand-soft text-fg shadow-[0_0_0_1px_var(--color-brand-solid)]',
        !disabled && !selected && 'cursor-pointer border-line bg-surface text-fg hover:border-line-strong',
        className,
      )}
      {...props}
    >
      <span className="text-sm font-bold">{label}</span>
      {caption && (
        <span
          className={cx(
            'text-xs font-semibold',
            disabled ? 'text-fg-disabled' : captionTone === 'success' ? 'text-success-fg' : 'text-fg-muted',
          )}
        >
          {caption}
        </span>
      )}
    </button>
  )
})
