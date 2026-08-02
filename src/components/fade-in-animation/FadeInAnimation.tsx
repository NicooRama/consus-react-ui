import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface FadeInAnimationProps extends ComponentPropsWithoutRef<'div'> {
  delay?: number
  additionalDelay?: number
  index?: number
  children: ReactNode
}

/**
 * Entrada con desplazamiento, escalonada por `index`.
 *
 * El keyframe vive en `styles/animations.css`; la duración es por instancia
 * (depende de `index`), así que va inline.
 *
 * `motion-reduce:animate-none` la desactiva bajo `prefers-reduced-motion`: una
 * entrada con desplazamiento lateral es exactamente el tipo de movimiento que
 * dispara malestar vestibular.
 */
export const FadeInAnimation = forwardRef<HTMLDivElement, FadeInAnimationProps>(
  function FadeInAnimation(
    { delay = 500, additionalDelay = 50, index = 1, children, className = '', style, ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cx('consus-fade-in motion-reduce:animate-none', className)}
        style={{ animationDuration: `${delay + additionalDelay * index}ms`, ...style }}
        {...props}
      >
        {children}
      </div>
    )
  },
)
