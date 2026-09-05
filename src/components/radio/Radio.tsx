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
}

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
        'relative inline-flex items-start gap-2 touch-target',
        TEXT_SIZES[size],
        resolvedDisabled ? 'cursor-not-allowed text-fg-disabled' : 'cursor-pointer text-fg',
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
      {children && <span className="text-left">{children}</span>}
    </label>
  )
})
