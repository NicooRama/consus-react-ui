import { useState, type RefObject } from 'react'
import { useOriginalDimensions } from './useOriginalDimensions'

export interface RemoveElementHandler<T extends HTMLElement = HTMLElement> {
  removing: boolean
  ref: RefObject<T | null>
  originalWidth: number
  originalHeight: number
  handleRemove: () => Promise<void>
}

/**
 * Manage the "removing" lifecycle of an element: exposes a `removing` flag that
 * stays `true` while the (possibly async) `onRemove` callback runs, plus the
 * element's original dimensions (for exit animations).
 */
export function useRemoveElementHandler<T extends HTMLElement = HTMLElement>(
  onRemove: (() => unknown) | undefined,
): RemoveElementHandler<T> {
  const [removing, setRemoving] = useState(false)
  const { ref, originalWidth, originalHeight } = useOriginalDimensions<T>()

  const handleRemove = async (): Promise<void> => {
    if (!onRemove) return
    setRemoving(true)
    try {
      await onRemove()
    } finally {
      setRemoving(false)
    }
  }

  return {
    removing,
    ref,
    originalWidth,
    originalHeight,
    handleRemove,
  }
}
