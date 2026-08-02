import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode, forwardRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

import type { ConsusRender } from '../../utils/types'
import { Button } from '../button/Button'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-option-selector-container', className)} {...props} />
  },
)

export interface OptionSelectorProps<T = unknown>
  extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  options?: T[]
  /** Controlled selected value. */
  selected?: T
  onChange?: (option: T | null) => void
  comparator?: (option: T) => boolean
  /** A key to read off each item, or a render function. */
  render?: ConsusRender<T>
}

/** Turn a `ConsusRender` (key string or fn) into a render function. */
function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => ReactNode {
  if (typeof render === 'function') return render
  if (typeof render === 'string') return (item: T) => (item as Record<string, ReactNode>)[render]
  return (item: T) => item as ReactNode
}

export function OptionSelector<T = unknown>({
  options = [],
  selected,
  onChange = () => {},
  comparator,
  render,
  ...props
}: OptionSelectorProps<T>) {
  const [innerSelected, setInnerSelected] = useState<T | null | undefined>(selected)

  const compare = comparator ?? ((option: T) => innerSelected === option)

  useEffect(() => {
    setInnerSelected(selected)
  }, [selected])

  const display = normalizeDisplay(render)

  const handleChange = (optionSelected: T) => {
    const newOptionSelected = optionSelected === innerSelected ? null : optionSelected
    setInnerSelected(newOptionSelected)
    onChange(newOptionSelected)
  }

  return (
    <Container {...props}>
      {options.map((option, index) => (
        <Button
          onClick={() => handleChange(option)}
          active={compare(option)}
          variant="secondary"
          key={index}
        >
          {display(option)}
        </Button>
      ))}
    </Container>
  )
}
