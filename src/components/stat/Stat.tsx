import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent, Size } from '../../utils/types'
import { Overline } from '../overline/Overline'
import { Text } from '../text/Text'

export type StatSize = Extract<Size, 'sm' | 'lg' | 'xlg'>

export interface StatProps extends ComponentPropsWithoutRef<'div'> {
  /** Qué es el número: "Total", "Última vez", "Estimado". */
  label: ReactNode
  value: ReactNode
  /** Aclaración bajo el número: contra qué se compara, de qué período es. */
  hint?: ReactNode
  size?: StatSize
  align?: 'start' | 'end'
  /** Tiñe el número. Para un total que además es un juicio: barato, caro, vencido. */
  intent?: ConsusIntent
}

/**
 * Un número con su rótulo: el par que resume una pantalla.
 *
 * El rótulo va ARRIBA y en `Overline`. Es al revés de como se escribe una
 * oración, y es a propósito: el número es lo que se busca al mirar, y ponerlo
 * segundo obliga a leer el rótulo para llegar a él. Arriba, el rótulo se saltea
 * de un vistazo cuando ya se sabe qué es.
 *
 * `leading="none"` en el número para que el par quede compacto: son dos líneas
 * que se leen como una sola cosa, no dos párrafos.
 */
export const Stat = forwardRef<HTMLDivElement, StatProps>(function Stat(
  { label, value, hint, size = 'lg', align = 'start', intent, className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex flex-col gap-xxs',
        align === 'end' ? 'items-end text-right' : 'items-start',
        className,
      )}
      {...props}
    >
      <Overline>{label}</Overline>
      <Text size={size} weight="bold" leading="none" intent={intent}>
        {value}
      </Text>
      {hint && (
        <Text size="xxs" color="subtle">
          {hint}
        </Text>
      )}
    </div>
  )
})
