import { forwardRef, useState, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface ImageProps extends ComponentPropsWithoutRef<'div'> {
  src: string | undefined
  alt: string
  /** Imagen que se muestra mientras carga la real. */
  placeholder?: string
}

export const Image = forwardRef<HTMLDivElement, ImageProps>(function Image(
  { src, alt, placeholder, className = '', ...props },
  ref,
) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  return (
    <div
      ref={ref}
      className={cx(
        'flex h-full w-full items-center justify-center rounded-md border border-line',
        'bg-surface p-0.5 max-mobile:max-h-[200px]',
        className,
      )}
      {...props}
    >
      <img
        src={src}
        // Si la imagen falló, el `alt` se vacía: describir algo que no se ve
        // solo agrega ruido, y un alt vacío la marca como decorativa.
        alt={!error ? alt : ''}
        onLoad={() => setLoading(false)}
        onError={() => setError(true)}
        className="max-h-full min-h-[80%] max-w-full min-w-[80%] bg-contain bg-center bg-no-repeat object-contain"
        style={
          loading && placeholder ? { backgroundImage: `url(${placeholder})` } : undefined
        }
      />
    </div>
  )
})
