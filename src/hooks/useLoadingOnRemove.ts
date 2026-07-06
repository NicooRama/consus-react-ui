import { useState } from 'react'

/**
 * Wrap a (possibly async) remove callback with a loading flag.
 *
 * Returns a **typed tuple**:
 * ```ts
 * const [removing, handleRemove] = useLoadingOnRemove(onRemove)
 * ```
 */
export function useLoadingOnRemove(
  onRemove: () => unknown,
): [boolean, () => Promise<void>] {
  const [removing, setRemoving] = useState(false)

  const handleOnRemove = async (): Promise<void> => {
    setRemoving(true)
    try {
      await onRemove()
    } finally {
      setRemoving(false)
    }
  }

  return [removing, handleOnRemove]
}
