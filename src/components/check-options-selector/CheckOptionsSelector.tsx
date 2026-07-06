import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled, { css } from 'styled-components'

import type { ComparatorFn, ConsusRender } from '../../utils/types'
import { Checkbox } from '../checkbox/Checkbox'
import { mobileMediaQuery } from '../../styles/common'
import { swiperScrollBar } from '../../styles/css.utils'

const Component = styled.div<{ $withScroll: boolean }>`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs}px;
  flex-wrap: wrap;

  ${mobileMediaQuery} {
    ${({ theme, $withScroll }) =>
      $withScroll &&
      css`
        flex-wrap: nowrap;
        ${swiperScrollBar(theme)}
      `}
  }

  .checkbox {
    color: black;
    display: inline-flex;
    border: ${({ theme }) => theme.border};
    border-radius: ${({ theme }) => theme.borderRadius}px;
    padding: 10.5px 16px 10.5px 10px;

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary.normal};
    }

    ${mobileMediaQuery} {
      width: 100%;
    }
  }
`

/** Turn a `ConsusRender` (key string or fn) into a render function. */
function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => ReactNode {
  if (typeof render === 'function') return render
  if (typeof render === 'string') return (item: T) => (item as Record<string, ReactNode>)[render]
  return (item: T) => item as ReactNode
}

/** Controlled multi-selection state with a customizable comparator. */
function useSelectOptions<T>(
  options: T[],
  selecteds: T[],
  onChange: (selecteds: T[]) => void,
  comparator?: ComparatorFn<T>,
) {
  const [innerSelecteds, setInnerSelecteds] = useState<T[]>(selecteds || [])

  const compare: ComparatorFn<T> = comparator ?? ((option: T) => (selected: T) => selected === option)

  useEffect(() => {
    setInnerSelecteds(selecteds)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(selecteds)])

  const handleChange = (i: number) => {
    const updatedSelecteds: T[] = [...innerSelecteds]
    const option = options[i]
    if (option === undefined) return
    if (innerSelecteds.includes(option)) {
      updatedSelecteds.splice(
        updatedSelecteds.findIndex((u) => u === option),
        1,
      )
    } else {
      updatedSelecteds.push(option)
    }

    setInnerSelecteds(updatedSelecteds)
    onChange(updatedSelecteds)
  }

  const isSelected = (option: T) => innerSelecteds.some(compare(option))

  return { selecteds: innerSelecteds, handleChange, isSelected }
}

export interface CheckOptionsSelectorProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  options: T[]
  selecteds?: T[]
  render?: ConsusRender<T>
  comparator?: ComparatorFn<T>
  onChange: (selecteds: T[]) => void
  children?: ReactNode
  withScroll?: boolean
}

export function CheckOptionsSelector<T>({
  options,
  selecteds = [],
  comparator,
  render,
  onChange,
  children,
  withScroll = true,
  ...props
}: CheckOptionsSelectorProps<T>) {
  const { handleChange, isSelected } = useSelectOptions(options, selecteds, onChange, comparator)

  const display = normalizeDisplay(render)

  return (
    <Component $withScroll={withScroll} {...props}>
      {options.map((option, i) => (
        <Checkbox
          key={i}
          className="checkbox"
          checked={isSelected(option)}
          handleLabelClick
          onChange={() => handleChange(i)}
          data-testid="checkbox"
        >
          {display(option)}
        </Checkbox>
      ))}
      {!!children && children}
    </Component>
  )
}
