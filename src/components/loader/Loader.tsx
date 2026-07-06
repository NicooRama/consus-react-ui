import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

export interface LoaderProps extends ComponentPropsWithoutRef<'div'> {
  /** Diameter of the spinner in pixels. */
  size?: number
  /** Horizontally centre the spinner within its container. */
  center?: boolean
}

const StyledLoader = styled.div`
  .loader {
    border: 4px solid rgba(0, 0, 0, 0.1);
    border-radius: 50%;
    border-left-color: ${({ theme }) => theme.colors.primary.normal};
    animation: spin 1s ease infinite;

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  }

  &.center {
    width: 100%;
    display: flex;
    justify-content: center;
  }
`

export const Loader = forwardRef<HTMLDivElement, LoaderProps>(function Loader(
  { size = 36, center = true, className = '', ...props },
  ref,
) {
  return (
    <StyledLoader ref={ref} className={`${className} ${center ? 'center' : ''}`.trim()} {...props}>
      <div className="loader" style={{ width: size, height: size }} />
    </StyledLoader>
  )
})
