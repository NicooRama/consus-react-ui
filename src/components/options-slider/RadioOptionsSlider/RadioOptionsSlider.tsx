import { useEffect, useState, type ReactElement } from 'react'

import type { ComparatorFn } from '../../../utils/types'
import { OptionsSliderContainer } from '../OptionsSliderContainer'
import type { OptionsSliderRender } from '../optionsSlider.types'

export interface RadioOptionsSliderProps<T = unknown> {
  options: T[]
  selected?: T
  comparator?: ComparatorFn<T>
  onChange: (option: T | undefined) => void
  withScroll?: boolean
  'data-testid'?: string
  render: (props: OptionsSliderRender<T>) => ReactElement
}

/** Manages a single-selection list; re-selecting the active option clears it. */
function useSelectOption<T>(
  options: T[],
  selected: T | undefined,
  onChange: (selected: T | undefined) => void,
  comparator?: ComparatorFn<T>,
) {
  const [innerSelected, setInnerSelected] = useState<T | undefined>(selected)

  const compare: ComparatorFn<T> =
    comparator ?? ((option: T) => (sel: T) => sel === option)

  useEffect(() => {
    setInnerSelected(selected)
  }, [selected])

  const handleChange = (i: number) => {
    const option = options[i]
    if (option === innerSelected) {
      setInnerSelected(undefined)
      onChange(undefined)
      return
    }
    setInnerSelected(option)
    onChange(option)
  }

  const isSelected = (option: T) => compare(option)(innerSelected as T)

  return { innerSelected, handleChange, isSelected }
}

export function RadioOptionsSlider<T = unknown>({
  options,
  comparator,
  selected,
  onChange,
  withScroll = true,
  render,
  ...props
}: RadioOptionsSliderProps<T>) {
  const { handleChange, isSelected } = useSelectOption(options, selected, onChange, comparator)

  return (
    <OptionsSliderContainer data-testid="radio-options-selector" withScroll={withScroll} {...props}>
      {options.map((option, i) =>
        render({ option, active: isSelected(option), onClick: () => handleChange(i) }),
      )}
    </OptionsSliderContainer>
  )
}
