import { useCallback, useEffect, useState } from 'react'

export type ColorScheme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'consus-color-scheme'

const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined'

const readStored = (): ColorScheme => {
  if (!isBrowser) return 'system'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  } catch {
    // localStorage puede tirar en modo privado de Safari o con cookies bloqueadas.
    return 'system'
  }
}

/**
 * Modo de color de la app.
 *
 * Cambiar de modo escribe un atributo en `<html>` y nada más: **no hay re-render
 * del árbol**. Con el theme como objeto JS (v4) cambiar de modo exigía un objeto
 * nuevo, re-render completo y regeneración de todas las clases de
 * styled-components — y aun así los global styles de toast, datepicker y
 * typeahead quedaban afuera porque no leían el theme.
 *
 * Ahora los tres siguen las mismas custom properties y cambian solos.
 *
 * `'system'` quita el atributo y deja que mande `prefers-color-scheme`; una
 * elección explícita del usuario siempre gana sobre la preferencia del SO.
 */
export const useColorScheme = (): {
  scheme: ColorScheme
  /** El modo efectivamente aplicado — resuelve `'system'` a `'light'`/`'dark'`. */
  resolved: 'light' | 'dark'
  setScheme: (next: ColorScheme) => void
  toggle: () => void
} => {
  const [scheme, setSchemeState] = useState<ColorScheme>(readStored)
  const [systemDark, setSystemDark] = useState(
    () => isBrowser && window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    if (!isBrowser) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!isBrowser) return
    const root = document.documentElement
    if (scheme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', scheme)
    try {
      if (scheme === 'system') window.localStorage.removeItem(STORAGE_KEY)
      else window.localStorage.setItem(STORAGE_KEY, scheme)
    } catch {
      /* no-op: ver readStored */
    }
  }, [scheme])

  const setScheme = useCallback((next: ColorScheme) => setSchemeState(next), [])

  const resolved: 'light' | 'dark' =
    scheme === 'system' ? (systemDark ? 'dark' : 'light') : scheme

  const toggle = useCallback(
    () => setSchemeState(resolved === 'dark' ? 'light' : 'dark'),
    [resolved],
  )

  return { scheme, resolved, setScheme, toggle }
}

/**
 * Script a inyectar inline en el `<head>`, ANTES de cualquier CSS o JS.
 *
 * Sin esto hay flash: el HTML pinta en claro y el `useEffect` recién aplica el
 * atributo después de hidratar. Es el único código de theming que tiene que
 * correr de forma síncrona y bloqueante.
 *
 *     <script dangerouslySetInnerHTML={{ __html: colorSchemeBootstrapScript }} />
 */
export const colorSchemeBootstrapScript = `(function(){try{var s=localStorage.getItem('${STORAGE_KEY}');if(s==='dark'||s==='light'){document.documentElement.setAttribute('data-theme',s)}}catch(e){}})()`
