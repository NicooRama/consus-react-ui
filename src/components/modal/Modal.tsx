import { useId, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { CloseButton } from '../overlay/CloseButton'
import { Text } from '../text/Text'
import { useModalDialog } from '../overlay/useModalDialog'

export type ModalSize = 'sm' | 'md' | 'lg'

export interface ModalProps {
  open: boolean
  onClose: () => void
  /** Encabezado. Nombra al diálogo vía `aria-labelledby`. */
  title: ReactNode
  /** Una línea bajo el título. Lo que hay que saber ANTES de decidir. */
  description?: ReactNode
  children?: ReactNode
  /** Pie de acciones. La primaria va última, a la derecha. */
  footer?: ReactNode
  size?: ModalSize
  /** Se apaga cuando cerrar por accidente pierde trabajo. */
  closeOnBackdrop?: boolean
  /** Oculta la X. Solo para diálogos donde hay que elegir sí o sí. */
  hideCloseButton?: boolean
  closeLabel?: string
  className?: string
}

const SIZES: Record<ModalSize, string> = {
  sm: 'w-[min(380px,100%)]',
  md: 'w-[min(480px,100%)]',
  lg: 'w-[min(680px,100%)]',
}

/**
 * Diálogo modal: para DECIDIR.
 *
 * ─── Cuándo no usarlo ────────────────────────────────────────────────────────
 * Si el contenido se puede configurar sin perder de vista lo de atrás, es un
 * `Drawer`. Si solo confirma algo que ya pasó, es un `Toast`. El modal tapa la
 * pantalla y bloquea todo lo demás, así que solo se justifica cuando la
 * decisión no puede esperar.
 *
 * ─── Accesibilidad ───────────────────────────────────────────────────────────
 * Se apoya en `<dialog>` + `showModal()`: la trampa de foco, Escape, el fondo
 * inerte y la top layer los pone el navegador. Ver `overlay/useModalDialog`.
 *
 * El nombre del diálogo sale del título por `aria-labelledby` en vez de un
 * `aria-label` duplicado: si el título cambia, el nombre accesible cambia con
 * él y no hay dos textos que mantener sincronizados.
 */
export const Modal = ({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  hideCloseButton = false,
  closeLabel = 'Cerrar',
  className = '',
}: ModalProps) => {
  const titleId = useId()
  const descriptionId = useId()
  const { ref, dialogProps } = useModalDialog({ open, onClose, closeOnBackdrop })

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description === undefined ? undefined : descriptionId}
      {...dialogProps}
      className={cx('consus-dialog consus-dialog-center', SIZES[size], className)}
    >
      <div className="flex flex-col gap-md p-lg">
        <div className="flex items-start justify-between gap-md">
          <div className="flex min-w-0 flex-col gap-0.5">
            <Text tag="h2" id={titleId} size="lg" weight="bold">
              {title}
            </Text>
            {description !== undefined && (
              <Text id={descriptionId} size="xs" color="muted">
                {description}
              </Text>
            )}
          </div>
          {!hideCloseButton && (
            <CloseButton aria-label={closeLabel} onClick={onClose} className="-mt-1 -mr-1" />
          )}
        </div>

        {children !== undefined && <div className="flex flex-col gap-md">{children}</div>}

        {footer !== undefined && (
          <div className="flex flex-wrap justify-end gap-sm pt-xs">{footer}</div>
        )}
      </div>
    </dialog>
  )
}
