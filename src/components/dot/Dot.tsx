import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import type { ConsusIntent } from '../../utils/types'
import { INTENT_BG } from '../../styles/intent'
import { cx } from '../../utils/cx'

export type DotSize = 'sm' | 'md' | 'lg'

const SIZES: Record<DotSize, string> = {
  sm: 'size-[6px]',
  md: 'size-[8px]',
  lg: 'size-[10px]',
}

export interface DotProps extends Omit<ComponentPropsWithoutRef<'span'>, 'color'> {
  intent?: ConsusIntent
  size?: DotSize
  /**
   * Qué significa el color, para el lector de pantalla.
   *
   * Sin esto el punto es decorativo y se marca `aria-hidden`, que es lo correcto
   * cuando al lado hay texto que ya dice el estado ("Sin stock", "Vencido").
   * Cuando el punto es la ÚNICA señal, este label es lo que lo hace legible —
   * y conviene revisar si no correspondía texto visible: un color solo no
   * comunica (WCAG 1.4.1).
   */
  label?: string
}

/**
 * El punto de color que marca un estado.
 *
 * Aparece al principio de un chip de filtro, antes del nombre de un estado en
 * una lista, o junto a un ítem de leyenda. Estaba escrito a mano —
 * `<span className="h-[8px] w-[8px] rounded-full …" />` — en cada uno de esos
 * lugares, cada vez con un tamaño distinto.
 */
export const Dot = forwardRef<HTMLSpanElement, DotProps>(function Dot(
  { intent = 'neutral', size = 'md', label, className = '', ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx('inline-block flex-none rounded-full', SIZES[size], INTENT_BG[intent], className)}
      {...props}
    />
  )
})
