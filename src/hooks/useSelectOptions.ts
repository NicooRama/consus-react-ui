import { useEffect, useState } from 'react'
import type { ComparatorFn } from '../utils/types'

export interface UseSelectOptionsResult<T> {
  selecteds: T[]
  handleChange: (index: number) => void
  isSelected: (option: T) => boolean
}

/**
 * Multi-select state helper, generic over the option type `T`. Clicking an
 * option toggles its membership in the selected set.
 */
export function useSelectOptions<T>(
  options: T[],
  selecteds: T[],
  onChange: (selecteds: T[]) => void,
  comparator?: ComparatorFn<T>,
): UseSelectOptionsResult<T> {
  const [innerSelecteds, setInnerSelecteds] = useState<T[]>(selecteds || [])

  const compare: ComparatorFn<T> =
    comparator ?? ((option) => (candidate) => candidate === option)

  useEffect(() => {
    setInnerSelecteds(selecteds)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(selecteds)])

  const handleChange = (index: number): void => {
    const updatedSelecteds: T[] = [...innerSelecteds]
    const option = options[index]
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

  const isSelected = (option: T): boolean => {
    return innerSelecteds.some(compare(option))
  }

  return { selecteds: innerSelecteds, handleChange, isSelected }
}
