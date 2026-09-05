import { useEffect, useRef } from 'react'

/**
 * Maneja un `<dialog>` modal desde un booleano de React.
 *
 * ─── Por qué `<dialog>` y no un div con portal ───────────────────────────────
 * Un overlay hecho a mano necesita, como mínimo: trampa de foco, cerrar con
 * Escape, devolver el foco al disparador, `aria-modal`, inertizar el fondo y
 * apilarse por encima de todo. Cada una de esas piezas es una fuente de bugs
 * conocida, y las cinco vienen resueltas en `showModal()`:
 *
 *   · el foco no puede salir del diálogo, ni con Tab ni con el lector;
 *   · Escape dispara `cancel` sin listener global;
 *   · el resto del documento queda inerte, así que un lector no lo recorre;
 *   · va a la top layer, por encima de cualquier `z-index` del consumidor —
 *     que era el bug que tenía el tooltip con su `z-index: 2` hardcodeado;
 *   · `::backdrop` es un pseudo-elemento real, no un hermano posicionado.
 *
 * Lo único que hay que agregar es devolver el foco y bloquear el scroll del
 * fondo, que los navegadores todavía no hacen igual entre sí.
 *
 * ─── jsdom ───────────────────────────────────────────────────────────────────
 * jsdom no implementa `showModal()`. Sin el respaldo al atributo `open`, todo
 * test que renderice un modal abierto lo vería cerrado y pasaría en falso.
 */
export interface UseModalDialogOptions {
  open: boolean
  onClose: () => void
  /**
   * Cerrar tocando el fondo.
   *
   * Se apaga cuando cerrar por accidente pierde trabajo — un formulario a medio
   * llenar. En ese caso el único camino de salida es explícito.
   */
  closeOnBackdrop?: boolean
}

export const useModalDialog = ({
  open,
  onClose,
  closeOnBackdrop = true,
}: UseModalDialogOptions) => {
  const ref = useRef<HTMLDialogElement>(null)
  /** Quién tenía el foco antes de abrir, para devolvérselo al cerrar. */
  const opener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog === null) return

    if (open) {
      opener.current = document.activeElement as HTMLElement | null
      if (typeof dialog.showModal === 'function') {
        // Reabrir un diálogo ya abierto tira `InvalidStateError`; puede pasar
        // si el efecto corre dos veces (StrictMode en desarrollo).
        if (!dialog.open) dialog.showModal()
      } else {
        dialog.setAttribute('open', '')
      }
      // El scroll del fondo no se bloquea igual en todos los navegadores.
      const previous = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = previous
      }
    }

    if (dialog.open) {
      if (typeof dialog.close === 'function') dialog.close()
      else dialog.removeAttribute('open')
    }
    // Devolver el foco solo si sigue existiendo en el documento: el disparador
    // pudo haberse desmontado justamente por lo que hizo el diálogo.
    const target = opener.current
    if (target !== null && document.contains(target)) target.focus()
    return undefined
  }, [open])

  /**
   * `cancel` es Escape. Se previene y se delega en `onClose` para que el estado
   * de React sea siempre el que manda: si el navegador cerrara el diálogo por
   * su cuenta, el `open` del consumidor quedaría en `true` y no se podría
   * volver a abrir.
   */
  const onCancel = (event: { preventDefault: () => void }) => {
    event.preventDefault()
    onClose()
  }

  /**
   * El click en el backdrop llega como un click en el `<dialog>` mismo: el
   * pseudo-elemento no es un target. Se compara contra el propio elemento para
   * no cerrar cuando el click nació dentro del contenido.
   */
  const onClick = (event: { target: EventTarget | null }) => {
    if (!closeOnBackdrop) return
    if (event.target === ref.current) onClose()
  }

  return { ref, dialogProps: { onCancel, onClick } }
}
