import { type ComponentPropsWithoutRef, type ReactNode, forwardRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

import type { ConsusRender } from '../../utils/types'
import { RadioButton } from '../radio-button/RadioButton'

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
}

export function RadioButtonGroup<T>({
  options,
  render,
  onCheck,
  selected,
  comparator,
  className = '',
  disabled,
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
