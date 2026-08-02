import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

export interface SidebarContextValue {
  /** Drawer abierto. Solo aplica por debajo del breakpoint de escritorio. */
  opened: boolean
  close: () => void
  open: () => void
  toggle: () => void
  /** Modo riel en escritorio: solo iconos. */
  collapsed: boolean
  setCollapsed: (value: boolean) => void
  toggleCollapsed: () => void
}

const SidebarContext = createContext<SidebarContextValue>({
  opened: false,
  close: () => {},
  open: () => {},
  toggle: () => {},
  collapsed: false,
  setCollapsed: () => {},
  toggleCollapsed: () => {},
})

const STORAGE_KEY = 'consus-sidebar-collapsed'

export interface SidebarProviderProps {
  /** Estado inicial del riel. */
  defaultCollapsed?: boolean
  /** Recordar la elección de riel en `localStorage`. */
  persistCollapsed?: boolean
  children?: ReactNode
}

const readStored = (fallback: boolean): boolean => {
  if (typeof window === 'undefined') return fallback
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === null ? fallback : stored === 'true'
  } catch {
    // localStorage puede tirar en modo privado o con cookies bloqueadas.
    return fallback
  }
}

export const SidebarProvider = ({
  defaultCollapsed = false,
  persistCollapsed = true,
  children,
}: SidebarProviderProps) => {
  const [opened, setOpened] = useState(false)
  const [collapsed, setCollapsedState] = useState(() =>
    persistCollapsed ? readStored(defaultCollapsed) : defaultCollapsed,
  )

  const close = useCallback(() => setOpened(false), [])
  const open = useCallback(() => setOpened(true), [])
  const toggle = useCallback(() => setOpened((v) => !v), [])

  const setCollapsed = useCallback(
    (value: boolean) => {
      setCollapsedState(value)
      if (!persistCollapsed) return
      try {
        window.localStorage.setItem(STORAGE_KEY, String(value))
      } catch {
        /* no-op: ver readStored */
      }
    },
    [persistCollapsed],
  )

  const toggleCollapsed = useCallback(
    () => setCollapsed(!collapsed),
    [collapsed, setCollapsed],
  )

  /**
   * Con el drawer abierto se bloquea el scroll del documento.
   *
   * Sin esto el scroll "atraviesa" el overlay y mueve la página de atrás: el
   * usuario cierra el menú y quedó en otro lugar del que estaba.
   */
  useEffect(() => {
    if (!opened || typeof document === 'undefined') return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [opened])

  return (
    <SidebarContext.Provider
      value={{ opened, close, open, toggle, collapsed, setCollapsed, toggleCollapsed }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

export const useSidebar = () => useContext(SidebarContext)
