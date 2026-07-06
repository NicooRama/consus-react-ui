import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

const Container = styled.div``

export interface ErrorImageProps extends ComponentPropsWithoutRef<'div'> {
  'data-testid'?: string
}

export const ErrorImage = forwardRef<HTMLDivElement, ErrorImageProps>(function ErrorImage(
  { ...props },
  ref,
) {
  return <Container ref={ref} {...props} />
})
