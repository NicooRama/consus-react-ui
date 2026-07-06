import { useCallback, useMemo, useState } from 'react'

export interface ToggleControls {
  toggle: () => void
  turnOn: () => void
  turnOff: () => void
}

/**
 * Boolean toggle with named controls.
 *
 * Returns a **typed tuple**, so destructuring keeps full types:
 * ```ts
 * const [open, { toggle, turnOn, turnOff }] = useToggle(false)
 * ```
 * The legacy version returned `(boolean | object)[]`, forcing consumers to cast
 * to `any` — this fixes that.
 */
export function useToggle(initialState = false): [boolean, ToggleControls] {
  const [value, setValue] = useState(initialState)

  const toggle = useCallback(() => setValue((v) => !v), [])
  const turnOn = useCallback(() => setValue(true), [])
  const turnOff = useCallback(() => setValue(false), [])

  const controls = useMemo<ToggleControls>(
    () => ({ toggle, turnOn, turnOff }),
    [toggle, turnOn, turnOff],
  )

  return [value, controls]
}
