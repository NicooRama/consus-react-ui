import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

export interface HamburgerButtonProps extends ComponentPropsWithoutRef<'div'> {}

const Line = styled.div`
  height: 3px;
  border-radius: ${({ theme }) => theme.borderRadius}px;
  width: 25px;
  background-color: ${({ theme }) => theme.colors.sidebar.text.normal};
`

const Container = styled.div`
  display: flex;
  gap: 6px;
  padding: ${({ theme }) => theme.spacing.sm}px;
  flex-direction: column;
  width: fit-content;
  cursor: pointer;

  &:hover {
    transition-duration: 0.2s;

    * {
      background-color: ${({ theme }) => theme.colors.sidebar.text.hover};
    }
  }

  &:active {
    transition-duration: 0.2s;
    background-color: ${({ theme }) => theme.colors.sidebar.background.hover};
    border-radius: 50px;

    div {
      background-color: ${({ theme }) => theme.colors.sidebar.text.active};
    }
  }
`

export const HamburgerButton = forwardRef<HTMLDivElement, HamburgerButtonProps>(
  function HamburgerButton({ onClick, ...props }, ref) {
    return (
      <Container ref={ref} onClick={onClick} role="button" {...props}>
        <Line />
        <Line />
        <Line />
      </Container>
    )
  },
)
