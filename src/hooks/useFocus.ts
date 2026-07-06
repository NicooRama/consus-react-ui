import { useCallback, useRef, type RefObject } from 'react'

/**
 * Imperatively focus an element via a ref.
 *
 * Returns a **typed tuple**:
 * ```ts
 * const [inputRef, setFocus] = useFocus<HTMLInputElement>()
 * <input ref={inputRef} />
 * ```
 * The legacy version returned `[any, () => void]`; this keeps the element type.
 */
export function useFocus<T extends HTMLElement = HTMLElement>(): [RefObject<T | null>, () => void] {
  const htmlElRef = useRef<T>(null)

  const setFocus = useCallback(() => {
    htmlElRef.current?.focus()
  }, [])

  return [htmlElRef, setFocus]
}
