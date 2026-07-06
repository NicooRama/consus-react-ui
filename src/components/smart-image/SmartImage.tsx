import {
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type CSSProperties,
} from 'react'
import styled from 'styled-components'

import { PlaceholderImage } from './PlaceholderImage'

type Dimension = string | number

interface Dimensions {
  width: Dimension
  height: Dimension
}

const defaultDimensions: Dimensions = {
  width: 125,
  height: 125,
}

interface DimensionStyleProps {
  $width?: Dimension
  $height?: Dimension
}

/** Props received by a placeholder component rendered on error / missing `src`. */
export interface PlaceholderProps extends DimensionStyleProps {
  className?: string
  style?: CSSProperties
  'data-testid'?: string
}

const shouldForwardDimension = (prop: string) => prop !== '$width' && prop !== '$height'

const Container = styled.div.withConfig({
  shouldForwardProp: shouldForwardDimension,
})<DimensionStyleProps>`
  display: flex;
  width: ${({ $width }) => $width || defaultDimensions.width}px;
  height: ${({ $height }) => $height || defaultDimensions.height}px;

  img:after {
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #fff;
    font-family: 'Helvetica';
    font-weight: 300;
    line-height: 2;
    text-align: center;
    content: attr(alt);
  }
`

const StyledPlaceholderImage = styled(PlaceholderImage).withConfig({
  shouldForwardProp: shouldForwardDimension,
})<DimensionStyleProps>`
  display: flex;
  width: ${({ $width }) => $width || defaultDimensions.width}px;
  height: ${({ $height }) => $height || defaultDimensions.height}px;
  filter: opacity(0.3);
  transform: scale(0.7);
  object-fit: contain;
`

const StyledImg = styled.img.withConfig({
  shouldForwardProp: shouldForwardDimension,
})<DimensionStyleProps>`
  width: ${({ $width }) => $width || defaultDimensions.width}px;
  height: ${({ $height }) => $height || defaultDimensions.height}px;
  object-fit: scale-down;
`

export interface SmartImageProps extends ComponentPropsWithoutRef<'img'> {
  /** Component rendered when the image fails to load or has no `src`. */
  placeholder?: ComponentType<PlaceholderProps>
  dimensions?: Dimensions
  'data-testid'?: string
}

export const SmartImage = ({
  placeholder: Placeholder = StyledPlaceholderImage,
  dimensions,
  className,
  style,
  'data-testid': dataTestId = 'smart-image',
  ...props
}: SmartImageProps) => {
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setImgError(false)
  }, [props.src])

  const handleError = () => {
    setImgError(true)
  }

  if (imgError || !props.src) {
    return (
      <Placeholder
        $width={dimensions?.width || defaultDimensions.width}
        $height={dimensions?.height || defaultDimensions.height}
        data-testid={dataTestId}
        className={className}
        style={style}
      />
    )
  }

  return (
    <Container
      data-testid={dataTestId}
      $width={dimensions?.width}
      $height={dimensions?.height}
      className={className}
      style={style}
    >
      <StyledImg
        $width={dimensions?.width}
        $height={dimensions?.height}
        onError={handleError}
        {...props}
      />
    </Container>
  )
}
