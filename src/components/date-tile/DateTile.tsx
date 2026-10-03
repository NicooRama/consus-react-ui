import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface DateTileProps extends ComponentPropsWithoutRef<'button'> {
  /** Día de la semana abreviado: "Lun". */
  weekday: ReactNode
  /** Número del día: 5. */
  day: ReactNode
  /** Mes abreviado: "oct". */
  month?: ReactNode
  selected?: boolean
}

/**
 * Un día para elegir, en formato de hoja de calendario: día de la semana, número
 * grande y mes.
 *
 * Es para cuando las opciones son pocos días seguidos (las entregas de la semana,
 * los turnos disponibles). Para elegir cualquier fecha está `DatePicker`.
 *
 * El elegido se invierte en vez de teñirse de marca: suele ir encima de una fila
 * de franjas que sí usan el color de marca para la elegida, y dos selecciones del
 * mismo color en el mismo bloque no se distinguen.
 */
export const DateTile = forwardRef<HTMLButtonElement, DateTileProps>(function DateTile(
  { weekday, day, month, selected = false, disabled, className = '', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      className={cx(
        'flex min-h-[72px] w-[64px] flex-none cursor-pointer flex-col items-center justify-center gap-[1px] rounded-md border py-sm',
        'transition-colors duration-[var(--consus-dur-fast)]',
        selected
          ? 'border-inverse bg-inverse text-fg-inverse'
          : 'border-line bg-surface text-fg-muted hover:border-line-strong',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
      {...props}
    >
      <span className="text-xxs font-bold uppercase tracking-wider">{weekday}</span>
      <span className="text-lg font-bold leading-tight">{day}</span>
      {month && <span className="text-xxs">{month}</span>}
    </button>
  )
})

export interface DateTileGroupProps extends ComponentPropsWithoutRef<'div'> {
  /** Nombre accesible de la fila. */
  label: string
  children?: ReactNode
}

/**
 * La fila de días. No envuelve: se desliza de costado, porque una semana partida
 * en dos renglones se lee como dos semanas.
 */
export const DateTileGroup = forwardRef<HTMLDivElement, DateTileGroupProps>(function DateTileGroup(
  { label, className = '', children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cx('consus-scroll-x flex gap-xs pb-[2px]', className)}
      {...props}
    >
      {children}
    </div>
  )
})
