import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import type { Spacing as SpacingToken } from '../../utils/types'
import { parseMeasure } from '../../styles/css/style.utils'

export interface SpacingProps extends ComponentPropsWithoutRef<'div'> {
  /** Separación vertical a agregar debajo. Default `sm`. */
  spacing?: SpacingToken
}

/**
 * Espaciador vertical.
 *
 * Es puramente de layout, así que va `aria-hidden`: un `<div>` vacío en el árbol
 * de accesibilidad no aporta nada.
 */
export const Spacing = forwardRef<HTMLDivElement, SpacingProps>(function Spacing(
  { spacing = 'sm', style, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ marginBottom: parseMeasure(spacing), ...style }}
      {...props}
    />
  )
})
