import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`

export interface FadeInAnimationProps extends ComponentPropsWithoutRef<'div'> {
  delay?: number
  additionalDelay?: number
  index?: number
  children: ReactNode
}

const Container = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$delay',
})<{ $delay: number }>`
  animation: ${fadeIn} ${({ $delay }) => $delay}ms;
`

export const FadeInAnimation = forwardRef<HTMLDivElement, FadeInAnimationProps>(
  function FadeInAnimation(
    { delay = 500, additionalDelay = 50, index = 1, children, ...props },
    ref,
  ) {
    return (
      <Container ref={ref} $delay={delay + additionalDelay * index} {...props}>
        {children}
      </Container>
    )
  },
)
