import { forwardRef, useState, type ComponentPropsWithoutRef } from 'react'
import styled, { css } from 'styled-components'

import { mobileMediaQuery } from '../../styles/common'

export interface ImageProps extends ComponentPropsWithoutRef<'div'> {
  src: string | undefined
  alt: string
  /** Optional placeholder image URL shown while the image is loading. */
  placeholder?: string
}

const Container = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xxs}px;
  width: 100%;
  height: 100%;
  background-color: white;

  ${mobileMediaQuery} {
    max-height: 200px;
  }
`

const StyledImage = styled.img.withConfig({
  shouldForwardProp: (prop) => prop !== '$placeholder',
})<{ $placeholder?: string | false }>`
  max-width: 100%;
  max-height: 100%;
  ${({ $placeholder }) =>
    $placeholder &&
    css`
      background: url(${$placeholder}) no-repeat;
    `}
  background-position: center;
  background-size: contain;
  object-fit: contain;
  min-width: 80%;
  min-height: 80%;
`

export const Image = forwardRef<HTMLDivElement, ImageProps>(function Image(
  { src, alt, placeholder, ...props },
  ref,
) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const onLoadFinish = () => {
    setLoading(false)
  }

  const onError = () => {
    setError(true)
  }

  return (
    <Container ref={ref} {...props}>
      <StyledImage
        src={src}
        alt={!error ? alt : ''}
        $placeholder={loading && placeholder}
        onLoad={onLoadFinish}
        onError={onError}
      />
    </Container>
  )
})
