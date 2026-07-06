import { useEffect, useState } from 'react'

/**
 * Debounce a value. Returns a tuple of the debounced value and a setter that
 * lets you update the source value imperatively.
 */
export function useDebounce<T>(value: T, delay = 500): [T, (value: T) => void] {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return [debouncedValue, setDebouncedValue]
}
