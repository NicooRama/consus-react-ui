import { useSyncExternalStore } from 'react'

import { MOBILE_MAX_PX } from '../styles/common'

const QUERY = `(max-width: ${MOBILE_MAX_PX}px)`

/**
 * Una sola `MediaQueryList` para toda la app: N contenedores montados comparten
 * el mismo objeto del browser, así que el costo es un listener por componente
 * sobre una única evaluación de la media query, no N evaluaciones.
 */
let list: MediaQueryList | undefined

const getList = (): MediaQueryList | undefined => {
  if (typeof window === 'undefined' || !window.matchMedia) return undefined
  list ??= window.matchMedia(QUERY)
  return list
}

const subscribe = (onStoreChange: () => void): (() => void) => {
  const mql = getList()
  if (!mql) return () => {}
  mql.addEventListener('change', onStoreChange)
  return () => mql.removeEventListener('change', onStoreChange)
}

const getSnapshot = (): boolean => getList()?.matches ?? false

/** En el server no hay viewport: se asume desktop, igual que hacía la media query. */
const getServerSnapshot = (): boolean => false

/**
 * `true` por debajo del breakpoint mobile (768px).
 *
 * Es lo que hace funcionar la prop `mobile` de los contenedores. Antes el
 * override vivía en una media query de `box.css` y los valores viajaban como
 * custom properties inline (`--cx-gap-d` / `--cx-gap-m`) porque un estilo inline
 * le gana en especificidad a cualquier regla de clase.
 *
 * Ese rodeo tenía un agujero: **las custom properties heredan**. Un contenedor
 * sin `padding` propio no escribía `--cx-padding-d`, así que se comía el de su
 * ancestro y aparecía con un padding que nadie le pidió. Resolviendo el
 * breakpoint acá, cada contenedor escribe la propiedad CSS real y no hay nada
 * que heredar.
 */
export const useIsMobile = (): boolean =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
