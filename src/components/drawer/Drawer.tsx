import { useId, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { CloseButton } from '../overlay/CloseButton'
import { Text } from '../text/Text'
import { useModalDialog } from '../overlay/useModalDialog'

export type DrawerSide = 'right' | 'left'

export interface DrawerProps {
  open: boolean
  onClose: () => void
  title: ReactNode
  children?: ReactNode
  /** Pie fijo. Es donde va "Aplicar": no debe scrollear con el contenido. */
  footer?: ReactNode
  side?: DrawerSide
  /** Ancho del panel. Abajo del corte mobile ocupa todo. */
  width?: number | string
  closeOnBackdrop?: boolean
  closeLabel?: string
  className?: string
}

/**
 * Panel lateral: para CONFIGURAR sin perder el contexto.
 *
 * ─── Contra el modal ─────────────────────────────────────────────────────────
 * La diferencia no es la forma, es qué se está haciendo. El modal interrumpe
 * para que decidas una cosa y te vayas. El drawer acompaña mientras ajustás
 * algo cuyo efecto se ve detrás — filtros, propiedades, una vista previa.
 * Por eso conserva el borde de la pantalla y no se centra: deja ver lo que
 * está cambiando.
 *
 * Aun así usa `showModal()`. Aunque el fondo se VEA, no se puede tocar sin
 * cerrar el panel, y un panel que roba el foco pero deja tabular detrás es la
 * peor de las dos opciones.
 *
 * ─── Estructura ──────────────────────────────────────────────────────────────
 * Encabezado y pie son fijos; solo el medio scrollea. Con todo en un mismo
 * bloque desplazable, "Aplicar" queda debajo del pliegue justo cuando hay
 * muchos filtros — que es exactamente cuando más se lo necesita.
 */
export const Drawer = ({
  open,
  onClose,
  title,
  children,
  footer,
  side = 'right',
  width = 380,
  closeOnBackdrop = true,
  closeLabel = 'Cerrar',
  className = '',
}: DrawerProps) => {
  const titleId = useId()
  const { ref, dialogProps } = useModalDialog({ open, onClose, closeOnBackdrop })

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...dialogProps}
      style={{ '--consus-drawer-w': typeof width === 'number' ? `${width}px` : width } as never}
      className={cx(
        'consus-dialog',
        side === 'right' ? 'consus-dialog-right' : 'consus-dialog-left',
        className,
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex flex-none items-center justify-between gap-sm border-b border-line-muted p-md">
          <Text tag="h2" id={titleId} size="md" weight="bold">
            {title}
          </Text>
          <CloseButton aria-label={closeLabel} onClick={onClose} />
        </div>

        <div className="consus-scrollbar flex-1 overflow-y-auto p-md">{children}</div>

        {footer !== undefined && (
          <div className="flex flex-none gap-sm border-t border-line-muted p-md">{footer}</div>
        )}
      </div>
    </dialog>
  )
}
