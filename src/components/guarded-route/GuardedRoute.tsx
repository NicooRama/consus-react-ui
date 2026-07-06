import type { ComponentType, ReactElement, ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

export interface GuardedRouteProps {
  /** When `false`, the guard redirects to `redirectTo` instead of rendering. */
  isLoggedIn: boolean
  /** Component rendered (with `componentProps`) when the guard passes. */
  component?: ComponentType<Record<string, unknown>>
  /** Props forwarded to `component`. */
  componentProps?: Record<string, unknown>
  /** Element rendered when the guard passes (alternative to `component`). */
  element?: ReactElement
  /** Children rendered when the guard passes (alternative to `component`/`element`). */
  children?: ReactNode
  /** Path to redirect to when the guard fails. Defaults to `/ingresar`. */
  redirectTo?: string
}

/**
 * Route guard for react-router-dom v7. Renders its `component`, `element`, or
 * `children` when `isLoggedIn` is true; otherwise redirects to `redirectTo`
 * (default `/ingresar`) with `replace`.
 *
 * Ported from `@consus/react-ui`, which used the v5 `<Route render>` + `<Redirect>`
 * APIs (removed in v7).
 */
export const GuardedRoute = ({
  isLoggedIn,
  component: Component,
  componentProps = {},
  element,
  children,
  redirectTo = '/ingresar',
}: GuardedRouteProps): ReactElement => {
  if (!isLoggedIn) {
    return <Navigate to={redirectTo} replace />
  }

  if (Component) {
    return <Component {...componentProps} />
  }

  if (element) {
    return element
  }

  return <>{children}</>
}
