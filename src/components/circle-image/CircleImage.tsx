import { forwardRef } from 'react'
import styled, { css } from 'styled-components'

import { Image, type ImageProps } from '../image/Image'

interface CircleImageStyleProps {
  $clickeable: boolean
  $size: number
}

const StyledImage = styled(Image).withConfig({
  shouldForwardProp: (prop) => prop !== '$clickeable' && prop !== '$size',
})<CircleImageStyleProps>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ $size }) => $size * 2}px;
  width: ${({ $size }) => $size + 2}px;
  height: ${({ $size }) => $size + 2}px;
  min-width: ${({ $size }) => $size + 2}px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: ${({ $size }) => $size}px;
    max-height: ${({ $size }) => $size}px;
    border-radius: ${({ $size }) => $size}px;
  }

  ${({ $clickeable }) =>
    $clickeable &&
    css`
      &:hover {
        transition-duration: 0.1s;
        cursor: pointer;
        filter: opacity(50%);
      }
    `}
`

export interface CircleImageProps extends ImageProps {
  size?: number
  clickeable?: boolean
}

export const CircleImage = forwardRef<HTMLDivElement, CircleImageProps>(
  function CircleImage({ size = 50, clickeable = false, ...props }, ref) {
    return <StyledImage ref={ref} $clickeable={clickeable} $size={size} {...props} />
  },
)
