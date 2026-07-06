import { useEffect, useState } from 'react'
import type { ComparatorFn } from '../utils/types'

export interface UseSelectOptionResult<T> {
  innerSelected: T | undefined
  handleChange: (index: number) => void
  isSelected: (option: T) => boolean
}

/**
 * Single-select state helper, generic over the option type `T`. Clicking the
 * already-selected option deselects it (emitting `undefined`).
 */
export function useSelectOption<T>(
  options: T[],
  selected: T | undefined,
  onChange: (selected: T | undefined) => void,
  comparator?: ComparatorFn<T>,
): UseSelectOptionResult<T> {
  const [innerSelected, setInnerSelected] = useState<T | undefined>(selected)

  const compare: ComparatorFn<T> =
    comparator ?? ((option) => (candidate) => candidate === option)

  useEffect(() => {
    setInnerSelected(selected)
  }, [selected])

  const handleChange = (index: number): void => {
    const option = options[index]
    if (option === innerSelected) {
      setInnerSelected(undefined)
      onChange(undefined)
      return
    }
    setInnerSelected(option)
    onChange(option)
  }

  const isSelected = (option: T): boolean => {
    return compare(option)(innerSelected as T)
  }

  return { innerSelected, handleChange, isSelected }
}
