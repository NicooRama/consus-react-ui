import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { Loader } from '../loader/Loader'
import { cx } from '../../utils/cx'

export interface LoaderWrapperProps extends ComponentPropsWithoutRef<'div'> {
  loading: boolean
  size?: number
  /** Atajo que centra tanto el loader como el wrapper. */
  center?: boolean
  /** Centra el spinner. */
  centerLoader?: boolean
  /** Centra el elemento contenedor. */
  centerWrapper?: boolean
  children?: ReactNode
}

export const LoaderWrapper = forwardRef<HTMLDivElement, LoaderWrapperProps>(function LoaderWrapper(
  {
    loading,
    children,
    size = 36,
    center = false,
    centerLoader = false,
    centerWrapper = false,
    className = '',
    ...props
  },
  ref,
) {
  const resolvedCenterLoader = center || centerLoader
  const resolvedCenterWrapper = center || centerWrapper

  return (
    <div
      ref={ref}
      // Marca la región como ocupada mientras carga: el contenido de abajo está
      // desactualizado o ausente, y eso hay que comunicarlo.
      aria-busy={loading || undefined}
      className={cx(resolvedCenterWrapper && 'center mx-auto', className)}
      {...props}
    >
      {loading ? <Loader size={size} center={resolvedCenterLoader} /> : children}
    </div>
  )
})
