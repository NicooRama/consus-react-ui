import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

import { Loader } from '../loader/Loader'

const Container = styled.div`
  &.center {
    margin: 0 auto;
  }
`

export interface LoaderWrapperProps extends ComponentPropsWithoutRef<'div'> {
  loading: boolean
  size?: number
  /** Shorthand that centres both the loader and the wrapper. */
  center?: boolean
  /** Centre the loader spinner. */
  centerLoader?: boolean
  /** Centre the wrapper element. */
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
    <Container
      ref={ref}
      className={`${resolvedCenterWrapper ? 'center' : ''} ${className}`.trim()}
      {...props}
    >
      {loading ? <Loader size={size} center={resolvedCenterLoader} /> : children}
    </Container>
  )
})
