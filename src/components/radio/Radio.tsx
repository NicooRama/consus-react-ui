import { forwardRef, useId, type ChangeEvent, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ControlSize } from '../checkbox/Checkbox'
import { useRadioGroup } from './RadioGroup'

export interface RadioProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange' | 'type' | 'children'> {
  size?: ControlSize
  value: string
  invalid?: boolean
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void
  children?: ReactNode
  /**
   * `card` envuelve la opción en una tarjeta que se tiñe al elegirla: para
   * opciones con una línea de explicación, que en una lista de radios sueltos
   * quedan apretadas. Lo usa `RadioCard`; el indicador y el input son los mismos.
   */
  variant?: RadioVariant
  /** Solo para `card`: `center` alinea el radio al medio, para filas de un renglón con logo. */
  align?: 'start' | 'center'
}

export type RadioVariant = 'plain' | 'card'

const BOX_SIZES: Record<ControlSize, string> = {
  sm: 'size-[var(--consus-control-sm)]',
  md: 'size-[var(--consus-control-md)]',
  lg: 'size-[var(--consus-control-lg)]',
}

const TEXT_SIZES: Record<ControlSize, string> = { sm: 'text-xs', md: 'text-sm', lg: 'text-md' }

/**
 * Opción única. Idéntico al `Checkbox` salvo por el tipo nativo, el borde
 * redondo y que el indicador es un punto en vez de un check.
 *
 * Toma `name`, `checked` y `onChange` del `RadioGroup` que lo contenga. Usarlo
 * suelto es válido pero hay que pasarle `name` a mano — sin `name` compartido
 * las flechas no navegan entre opciones.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  {
    size = 'md',
    value,
    invalid,
    checked,
    disabled,
    onChange,
    children,
    className = '',
    id,
    name,
    variant = 'plain',
    align = 'start',
    ...props
  },
  ref,
) {
  const group = useRadioGroup()
  const reactId = useId()
  const inputId = id ?? reactId

  const resolvedName = name ?? group?.name
  const resolvedChecked = checked ?? (group ? group.value === value : undefined)
  const resolvedDisabled = disabled ?? group?.disabled

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(value, event)
    group?.onChange?.(value)
  }

  return (
    <label
      htmlFor={inputId}
      className={cx(
        variant === 'plain' && 'relative inline-flex items-start gap-2 touch-target',
        variant === 'card' && [
          'relative flex min-h-[52px] w-full gap-md rounded-md border px-md py-sm',
          align === 'center' ? 'items-center' : 'items-start',
          'transition-[border-color,background-color,box-shadow] duration-[var(--consus-dur-fast)]',
          'border-line bg-surface',
          /* el estado vive en el input nativo: la tarjeta lo lee con :has() en vez
             de duplicarlo en una prop */
          'has-[:checked]:border-brand-solid has-[:checked]:bg-brand-soft',
          'has-[:checked]:shadow-[0_0_0_1px_var(--color-brand-solid)]',
          'has-[:enabled:hover]:border-line-strong has-[:checked:hover]:border-brand-solid',
          'has-[:focus-visible]:focus-ring',
        ].join(' '),
        TEXT_SIZES[size],
        resolvedDisabled ? 'cursor-not-allowed text-fg-disabled' : 'cursor-pointer text-fg',
        variant === 'card' && resolvedDisabled && 'opacity-60',
        className,
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type="radio"
        name={resolvedName}
        value={value}
        checked={resolvedChecked}
        disabled={resolvedDisabled}
        aria-invalid={invalid || undefined}
        onChange={handleChange}
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden="true"
        className={cx(
          'relative grid shrink-0 place-items-center rounded-full border-[1.5px]',
          'border-line-strong bg-surface text-fg-on-brand-solid',
          'transition-[background-color,border-color] duration-[var(--consus-dur-fast)]',
          BOX_SIZES[size],
          "after:absolute after:size-[45%] after:scale-0 after:rounded-full after:bg-current after:content-['']",
          'after:transition-transform after:duration-[var(--consus-dur-fast)]',
          'after:ease-[var(--consus-ease-spring)]',
          'peer-checked:after:scale-100',
          'peer-[:checked:enabled]:border-brand-solid peer-[:checked:enabled]:bg-brand-solid',
          'peer-[:enabled:hover]:border-brand-solid',
          'peer-focus-visible:focus-ring',
          'peer-disabled:border-line-disabled peer-disabled:bg-disabled peer-disabled:text-fg-disabled',
          invalid && 'border-danger-solid',
        )}
      />
      {children && <span className={cx('text-left', variant === 'card' && 'flex min-w-0 flex-1 items-center gap-md')}>{children}</span>}
    </label>
  )
})
