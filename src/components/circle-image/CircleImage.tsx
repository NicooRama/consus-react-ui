import { forwardRef } from 'react'

import { Image, type ImageProps } from '../image/Image'
import { cx } from '../../utils/cx'

export interface CircleImageProps extends ImageProps {
  size?: number
  clickeable?: boolean
}

export const CircleImage = forwardRef<HTMLDivElement, CircleImageProps>(function CircleImage(
  { size = 50, clickeable = false, className = '', style, ...props },
  ref,
) {
  return (
    <Image
      ref={ref}
      className={cx(
        'flex items-center justify-center rounded-full border border-line',
        '[&_img]:rounded-full',
        '[&_img]:max-w-[var(--circle-image-size)] [&_img]:max-h-[var(--circle-image-size)]',
        clickeable && 'cursor-pointer transition-[filter] duration-100 hover:opacity-50',
        className,
      )}
      style={{
        width: size + 2,
        height: size + 2,
        minWidth: size + 2,
        // Las dimensiones internas dependen de `size`, que es un valor en runtime:
        // van por custom property para que las lea la regla del `<img>`.
        ['--circle-image-size' as string]: `${size}px`,
        maxWidth: undefined,
        ...style,
      }}
      {...props}
    />
  )
})
