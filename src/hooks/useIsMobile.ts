import { useSyncExternalStore } from 'react'

import { MOBILE_MAX_PX } from '../styles/common'

/**
 * Una `MediaQueryList` por consulta, compartida por toda la app.
 *
 * N componentes suscritos a la misma consulta comparten el mismo objeto del
 * browser: el costo es un listener por componente sobre una única evaluación, no
 * N evaluaciones. El caché es por query string porque desde v5.1 el breakpoint
 * es configurable — un sidebar que colapsa en 1024 y un contenedor que se apila
 * en 768 son dos consultas distintas y cada una necesita la suya.
 */
const lists = new Map<string, MediaQueryList>()

const queryFor = (maxWidth: number) => `(max-width: ${maxWidth - 0.02}px)`

const getList = (query: string): MediaQueryList | undefined => {
  if (typeof window === 'undefined' || !window.matchMedia) return undefined
  let list = lists.get(query)
  if (!list) {
    list = window.matchMedia(query)
    lists.set(query, list)
  }
  return list
}

/**
 * `true` por debajo del breakpoint indicado (768px por defecto).
 *
 * ─── Cuándo usarlo, y cuándo no ──────────────────────────────────────────────
 * Solo cuando el modo cambia QUÉ se renderiza y no solo cómo se ve: un drawer y
 * un riel no tienen los mismos controles, y esconder con CSS los que no
 * corresponden deja los dos juegos en el árbol de accesibilidad. Para todo lo
 * demás la respuesta correcta es una container query, que se adapta al ancho del
 * CONTENEDOR y no al del viewport.
 *
 * ─── Lo que costaba el rodeo anterior ────────────────────────────────────────
 * En v4 el override vivía en una media query de `box.css` y los valores viajaban
 * como custom properties inline (`--cx-gap-d` / `--cx-gap-m`), porque un estilo
 * inline le gana en especificidad a cualquier regla de clase. Ese rodeo tenía un
 * agujero: **las custom properties heredan**. Un contenedor sin `padding` propio
 * no escribía `--cx-padding-d`, así que se comía el de su ancestro y aparecía con
 * un padding que nadie le pidió.
 *
 * ─── SSR ─────────────────────────────────────────────────────────────────────
 * En el servidor no hay viewport y se asume escritorio. Un componente cuyo modo
 * dependa de esto va a hidratar en escritorio y corregirse en el primer efecto:
 * si el salto se nota, la decisión tiene que ir en CSS.
 */
export const useIsMobile = (maxWidth: number = MOBILE_MAX_PX): boolean => {
  const query = queryFor(maxWidth)

  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = getList(query)
      if (!mql) return () => {}
      mql.addEventListener('change', onStoreChange)
      return () => mql.removeEventListener('change', onStoreChange)
    },
    () => getList(query)?.matches ?? false,
    () => false,
  )
}
