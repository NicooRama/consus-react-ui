import { type ComponentPropsWithoutRef, type ReactNode, forwardRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

import type { ConsusRender } from '../../utils/types'
import { RadioButton, type RadioButtonVariant } from '../radio-button/RadioButton'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-radio-button-group-container', className)} {...props} />
  },
)

/** Turn a `ConsusRender` (key string or fn) into a render function. */
function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => ReactNode {
  if (typeof render === 'function') return render
  if (typeof render === 'string') return (item: T) => (item as Record<string, ReactNode>)[render]
  return (item: T) => item as ReactNode
}

export interface RadioButtonGroupProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  options: T[]
  render?: ConsusRender<T>
  selected?: T
  className?: string
  comparator?: (option: T) => boolean
  onCheck: (option: T) => void
  disabled?: boolean
  /**
   * Chrome de cada opción. Default: `bordered`.
   *
   * El default NO coincide con el de `<RadioButton>` suelto (`plain`) a
   * propósito: el marco de las opciones del grupo ya venía puesto desde el CSS
   * del contenedor, así que dejarlo en `plain` restilaría todos los grupos que
   * ya existen. Acá el marco pasó a ser la variante del propio radio, que es lo
   * que permite que un radio suelto también pueda tenerlo.
   */
  variant?: RadioButtonVariant
}

export function RadioButtonGroup<T>({
  options,
  render,
  onCheck,
  selected,
  comparator,
  className = '',
  disabled,
  variant = 'bordered',
  ...props
}: RadioButtonGroupProps<T>) {
  const display = normalizeDisplay(render)
  const isChecked = comparator ?? ((option: T) => option === selected)

  return (
    <Container className={className} {...props}>
      {options.map((option, index) => (
        <RadioButton
          onCheck={() => onCheck(option)}
          checked={isChecked(option)}
          variant={variant}
          className="radio-container"
          key={index}
          disabled={disabled}
        >
          {display(option)}
        </RadioButton>
      ))}
    </Container>
  )
}
