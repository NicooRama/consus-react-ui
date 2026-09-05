import { useId, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Text } from '../text/Text'
import { useModalDialog } from '../overlay/useModalDialog'

export interface BottomSheetProps {
  open: boolean
  onClose: () => void
  /** Encabezado. Puede omitirse visualmente, pero el nombre accesible no. */
  title: ReactNode
  /** Oculta el título dejándolo disponible para el lector. */
  hideTitle?: boolean
  children?: ReactNode
  closeOnBackdrop?: boolean
  className?: string
}

/**
 * Hoja inferior: el menú desplegable de una pantalla chica.
 *
 * ─── Por qué existe si ya hay `Menu` ─────────────────────────────────────────
 * Un menú anclado al disparador funciona con un mouse, que apunta con precisión
 * a cualquier parte de la pantalla. Con el pulgar no: la mitad superior de un
 * teléfono queda fuera de alcance con una mano, y un menú que se abre ahí
 * obliga a recolocar el aparato. La hoja aparece donde está el pulgar.
 *
 * ─── La agarradera ───────────────────────────────────────────────────────────
 * La barrita de arriba es la única señal de que esto se descarta arrastrando.
 * Es decorativa para el lector (`aria-hidden`): quien no la ve tiene Escape y
 * el botón de cerrar, que son caminos equivalentes y no dependen del gesto.
 *
 * El gesto de arrastre en sí lo pone el consumidor si lo quiere; acá no se
 * asume touch, porque la hoja también aparece en escritorio angosto.
 */
export const BottomSheet = ({
  open,
  onClose,
  title,
  hideTitle = false,
  children,
  closeOnBackdrop = true,
  className = '',
}: BottomSheetProps) => {
  const titleId = useId()
  const { ref, dialogProps } = useModalDialog({ open, onClose, closeOnBackdrop })

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...dialogProps}
      className={cx('consus-dialog consus-dialog-bottom', className)}
    >
      <div className="flex flex-col gap-md px-md pt-2.5 pb-lg">
        <span aria-hidden="true" className="mx-auto h-1 w-9 rounded-full bg-line-strong" />
        <Text tag="h2" id={titleId} size="md" weight="bold" className={hideTitle ? 'sr-only' : ''}>
          {title}
        </Text>
        {children}
      </div>
    </dialog>
  )
}
