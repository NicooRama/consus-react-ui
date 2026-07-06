import { useEffect, useState, type ReactElement } from 'react'

import type { ComparatorFn } from '../../../utils/types'
import { OptionsSliderContainer } from '../OptionsSliderContainer'
import type { OptionsSliderRender } from '../optionsSlider.types'

export interface CheckOptionsSliderProps<T = unknown> {
  options: T[]
  selecteds?: T[]
  comparator?: ComparatorFn<T>
  onChange: (options: T[]) => void
  withScroll?: boolean
  'data-testid'?: string
  render: (props: OptionsSliderRender<T>) => ReactElement
}

/** Manages a multi-selection list, delegating selection state to the caller via `onChange`. */
function useSelectOptions<T>(
  options: T[],
  selecteds: T[],
  onChange: (selecteds: T[]) => void,
  comparator?: ComparatorFn<T>,
) {
  const [innerSelecteds, setInnerSelecteds] = useState<T[]>(selecteds || [])

  const compare: ComparatorFn<T> =
    comparator ?? ((option: T) => (selected: T) => selected === option)

  useEffect(() => {
    setInnerSelecteds(selecteds)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(selecteds)])

  const handleChange = (i: number) => {
    const updatedSelecteds: T[] = [...innerSelecteds]
    const option = options[i]!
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

export function CheckOptionsSlider<T = unknown>({
  options,
  comparator,
  selecteds = [],
  onChange,
  withScroll = true,
  render,
  ...props
}: CheckOptionsSliderProps<T>) {
  const { handleChange, isSelected } = useSelectOptions(options, selecteds, onChange, comparator)

  return (
    <OptionsSliderContainer data-testid="shop-check-options" withScroll={withScroll} {...props}>
      {options.map((option, i) =>
        render({ option, active: isSelected(option), onClick: () => handleChange(i) }),
      )}
    </OptionsSliderContainer>
  )
}
