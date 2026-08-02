import { useCallback, useRef, useState } from 'react'

/**
 * Estado que funciona igual controlado y no controlado.
 *
 * ─── Qué bug elimina ─────────────────────────────────────────────────────────
 * Reemplaza el patrón que usaba `Checkbox`:
 *
 *     const [checked, setChecked] = useState(checkedProp)
 *     useEffect(() => setChecked(checkedProp), [checkedProp])
 *
 * Ese patrón pierde updates. Si el usuario tilda (estado interno → true) y el
 * padre rechaza el cambio manteniendo su prop en `false`, `checkedProp` nunca
 * cambió de valor, el efecto no dispara, y la UI queda mostrando `true` mientras
 * el padre cree que es `false`. Es el bug clásico de duplicar estado.
 *
 * Acá, si hay prop la prop MANDA siempre: no existe copia interna que pueda
 * divergir.
 */
export function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void,
): [T, (value: T) => void] {
  const isControlled = controlled !== undefined
  const [uncontrolled, setUncontrolled] = useState<T>(defaultValue)

  // El callback se lee de una ref para que `setValue` sea estable entre renders
  // aunque el consumidor pase una arrow function inline (el caso habitual).
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const isControlledRef = useRef(isControlled)
  isControlledRef.current = isControlled

  const setValue = useCallback((next: T) => {
    if (!isControlledRef.current) setUncontrolled(next)
    onChangeRef.current?.(next)
  }, [])

  return [isControlled ? controlled : uncontrolled, setValue]
}
