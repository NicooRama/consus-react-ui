import { createContext, useContext, useState, type ReactNode } from 'react'

export interface SidebarContextValue {
  opened: boolean
  close: () => void
  open: () => void
}

const SidebarContext = createContext<SidebarContextValue>({
  opened: false,
  close: () => {},
  open: () => {},
})

export interface SidebarProviderProps {
  children?: ReactNode
}

export const SidebarProvider = ({ children }: SidebarProviderProps) => {
  const [opened, setOpened] = useState(false)

  const close = () => {
    setOpened(false)
  }

  const open = () => {
    setOpened(true)
  }

  return (
    <SidebarContext.Provider value={{ opened, close, open }}>{children}</SidebarContext.Provider>
  )
}

export const useSidebar = () => useContext(SidebarContext)
