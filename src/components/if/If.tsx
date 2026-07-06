import type { ReactNode } from 'react'

export interface IfProps {
  /** When truthy, `children` is rendered; otherwise nothing is rendered. */
  condition: boolean
  children: ReactNode
}

export const If = ({ condition, children }: IfProps): ReactNode => (condition ? children : null)
