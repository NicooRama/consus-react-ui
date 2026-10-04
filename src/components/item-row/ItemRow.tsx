import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface ItemRowProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title: ReactNode
  /** La línea chica bajo el título: categoría, un link a la fuente. */
  meta?: ReactNode
  /** Foto del ítem, en un cuadro de 56px. Sin foto el cuadro no se dibuja. */
  imageSrc?: string
  imageAlt?: string
  /** Cantidad, en la misma pastilla que `LineItem` ("5×"). */
  quantity?: ReactNode
  /** Lo último de la fila: un `Badge` de estado, un precio, una acción. */
  trailing?: ReactNode
  /**
   * Atenúa la foto: el ítem todavía no está (se está cargando, falta procesar).
   * El texto queda legible a propósito: lo que todavía no llegó se tiene que
   * poder leer igual.
   */
  muted?: boolean
}

/**
 * Un ítem de un listado dentro de una tarjeta: foto, nombre con su contexto,
 * cantidad y estado.
 *
 * ─── Contra `LineItem` ───────────────────────────────────────────────────────
 * `LineItem` es una línea de un resumen de compra: texto chico, sin foto, para
 * repasar montos. Este es el listado principal de una pantalla, donde el ítem se
 * reconoce por la foto antes que por el nombre.
 *
 * Las filas se separan con un borde abajo: van una debajo de otra dentro de una
 * tarjeta, que ya pone el borde de afuera.
 */
export const ItemRow = forwardRef<HTMLDivElement, ItemRowProps>(function ItemRow(
  { title, meta, imageSrc, imageAlt = '', quantity, trailing, muted = false, className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('flex items-center gap-md border-b border-line-muted px-lg py-sm last:border-b-0', className)}
      {...props}
    >
      {imageSrc !== undefined && (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className={cx(
            'size-14 flex-none rounded-lg border border-line-muted bg-white object-contain transition-opacity',
            muted && 'opacity-55',
          )}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm leading-snug font-semibold text-pretty text-fg">{title}</span>
        {meta !== undefined && (
          <span className="flex flex-wrap items-center gap-x-sm gap-y-0.5 text-xs text-fg-subtle">{meta}</span>
        )}
      </div>
      {quantity !== undefined && (
        <span className="flex h-7 min-w-9 flex-none items-center justify-center rounded-md border border-line-muted bg-canvas px-xs text-sm font-bold text-fg">
          {quantity}×
        </span>
      )}
      {trailing !== undefined && <span className="flex flex-none items-center">{trailing}</span>}
    </div>
  )
})
