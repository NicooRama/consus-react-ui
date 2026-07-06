import { useEffect, useRef, useState, type RefObject } from 'react'

export interface OriginalDimensions<T extends HTMLElement = HTMLElement> {
  ref: RefObject<T | null>
  originalWidth: number
  originalHeight: number
}

/**
 * Capture an element's initial rendered width/height (once, on mount).
 * Useful for animating an element out while preserving its original box size.
 */
export function useOriginalDimensions<
  T extends HTMLElement = HTMLElement,
>(): OriginalDimensions<T> {
  const ref = useRef<T>(null)
  const [originalWidth, setOriginalWidth] = useState(0)
  const [originalHeight, setOriginalHeight] = useState(0)

  useEffect(() => {
    const width = ref.current ? ref.current.offsetWidth : 0
    const height = ref.current ? ref.current.offsetHeight : 0
    if (width > 0) {
      setOriginalWidth(width)
    }
    if (height > 0) {
      setOriginalHeight(height)
    }
  }, [])

  return { ref, originalWidth, originalHeight }
}
