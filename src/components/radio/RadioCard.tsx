import { forwardRef, type ReactNode } from 'react'

import { Radio, type RadioProps } from './Radio'

export interface RadioCardProps extends Omit<RadioProps, 'variant' | 'children' | 'title'> {
  title: ReactNode
  /** Una o dos líneas que explican la opción. */
  description?: ReactNode
  /**
   * Lo que va pegado al título en la misma línea: la pastilla "Principal" de una
   * dirección, un "Recomendado".
   */
  meta?: ReactNode
  /** Lo que va antes del texto: el logo de la tarjeta, el de la tienda. */
  leading?: ReactNode
}

/**
 * Un `Radio` en forma de tarjeta: título, una línea de explicación y, si hace
 * falta, un logo. Para elecciones únicas donde cada opción necesita decir qué
 * implica ("No reemplazar: si falta algo, no se envía y no se cobra").
 *
 * Es el mismo `Radio` —input nativo, mismo indicador, mismas flechas— con
 * `variant="card"`. Va dentro de un `RadioGroup`, idealmente con `minItemWidth`
 * para que las tarjetas se repartan en grilla.
 */
export const RadioCard = forwardRef<HTMLInputElement, RadioCardProps>(function RadioCard(
  { title, description, meta, leading, ...props },
  ref,
) {
  return (
    <Radio ref={ref} variant="card" {...props}>
      {leading}
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="flex flex-wrap items-center gap-xs">
          <span className="text-sm font-bold text-fg">{title}</span>
          {meta}
        </span>
        {description && <span className="text-xs leading-snug text-fg-muted">{description}</span>}
      </span>
    </Radio>
  )
})
