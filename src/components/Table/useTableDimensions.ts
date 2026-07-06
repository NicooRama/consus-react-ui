import { useEffect, useRef, useState, type RefObject } from 'react'

export const useTableDimensions = <T,>(
  items: T[],
): { ref: RefObject<HTMLTableSectionElement | null>; width: number; height: number } => {
  const ref = useRef<HTMLTableSectionElement>(null)
  const [width, setWidth] = useState(0)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (items.length === 0) {
      return
    }
    const nextWidth = ref.current ? ref.current.offsetWidth : 0
    const nextHeight = ref.current ? ref.current.offsetHeight : 0
    if (nextWidth > 0) {
      setWidth(nextWidth)
    }
    if (nextHeight > 0) {
      setHeight(nextHeight)
    }
  }, [items])

  return { ref, width, height }
}
