import {
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type CSSProperties,
} from 'react'

import { PlaceholderImage } from './PlaceholderImage'
import { cx } from '../../utils/cx'

type Dimension = string | number

interface Dimensions {
  width: Dimension
  height: Dimension
}

const defaultDimensions: Dimensions = {
  width: 125,
  height: 125,
}

/** Coacciona un número a px y deja pasar strings ya dimensionados. */
const toPx = (value: Dimension | undefined, fallback: Dimension): string | number =>
  value ?? fallback

interface DimensionStyleProps {
  $width?: Dimension
  $height?: Dimension
}

/** Props que recibe un placeholder al fallar la carga o faltar `src`. */
export interface PlaceholderProps extends DimensionStyleProps {
  className?: string
  style?: CSSProperties
  'data-testid'?: string
}

/**
 * Placeholder por defecto: la misma ilustración, atenuada y reducida.
 *
 * Las dimensiones van por `style` y no por clase: llegan como props en runtime
 * (`dimensions={{ width: 200, height: 90 }}`), y Tailwind no puede generar una
 * clase para un valor que no existe en el código fuente.
 */
const DefaultPlaceholder = ({ $width, $height, className = '', style, ...props }: PlaceholderProps) => (
  <PlaceholderImage
    className={cx('flex scale-70 object-contain opacity-30', className)}
    style={{
      width: toPx($width, defaultDimensions.width),
      height: toPx($height, defaultDimensions.height),
      ...style,
    }}
    {...props}
  />
)

export interface SmartImageProps extends ComponentPropsWithoutRef<'img'> {
  /** Componente a renderizar si la imagen falla o no tiene `src`. */
  placeholder?: ComponentType<PlaceholderProps>
  dimensions?: Dimensions
  'data-testid'?: string
}

export const SmartImage = ({
  placeholder: Placeholder = DefaultPlaceholder,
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

  const width = toPx(dimensions?.width, defaultDimensions.width)
  const height = toPx(dimensions?.height, defaultDimensions.height)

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
    <div
      data-testid={dataTestId}
      className={cx('flex', className)}
      style={{ width, height, ...style }}
    >
      <img
        onError={() => setImgError(true)}
        className="object-scale-down"
        style={{ width, height }}
        {...props}
      />
    </div>
  )
}
