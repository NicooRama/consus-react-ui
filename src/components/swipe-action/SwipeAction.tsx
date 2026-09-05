import { useRef, useState, type PointerEvent, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent } from '../../utils/types'
import { INTENT_SOLID } from '../../styles/intent'

export interface SwipeActionProps {
  children: ReactNode
  /** Qué pasa al confirmar. */
  onAction: () => void
  /** Texto del panel que queda detrás. */
  actionLabel: string
  intent?: ConsusIntent
  /** Ancho del panel revelado. */
  width?: number
  className?: string
}

/**
 * Fila con una acción revelada al deslizar.
 *
 * ─── El gesto NUNCA es el único camino ───────────────────────────────────────
 * Deslizar no se descubre, no funciona con teclado y no existe para un lector
 * de pantalla. Por eso el panel revelado es un `<button>` de verdad, alcanzable
 * con Tab aunque esté tapado, y la misma acción tiene que estar además en el
 * menú de la fila. Este componente es un atajo para quien ya lo conoce, no la
 * forma de hacer la acción (WCAG 2.5.1 y 2.1.1).
 *
 * ─── Por qué Pointer Events y no touch ───────────────────────────────────────
 * `pointer*` cubre dedo, lápiz y mouse con un solo juego de handlers, y
 * `setPointerCapture` mantiene el seguimiento aunque el dedo se salga del
 * elemento a mitad del arrastre — sin eso, un deslizamiento rápido deja la fila
 * trabada a media apertura.
 *
 * ─── El umbral ───────────────────────────────────────────────────────────────
 * Se abre pasada la mitad del panel. Con un umbral chico, cualquier scroll
 * vertical con algo de diagonal abre filas sin querer; con uno grande, hay que
 * arrastrar hasta el borde de la pantalla.
 */
export const SwipeAction = ({
  children,
  onAction,
  actionLabel,
  intent = 'danger',
  width = 84,
  className = '',
}: SwipeActionProps) => {
  const [open, setOpen] = useState(false)
  const [drag, setDrag] = useState(0)
  const start = useRef<number | null>(null)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // Solo el gesto táctil o de lápiz arrastra: con mouse, el patrón es el
    // menú de la fila, y arrastrar con el botón apretado no es algo que nadie
    // intente en escritorio.
    if (event.pointerType === 'mouse') return
    start.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (start.current === null) return
    const delta = event.clientX - start.current
    // Solo hacia la izquierda, y nunca más allá del ancho del panel: seguir
    // arrastrando de más deja un hueco vacío detrás de la fila.
    setDrag(Math.max(Math.min(delta + (open ? -width : 0), 0), -width))
  }

  const onPointerUp = () => {
    if (start.current === null) return
    start.current = null
    setOpen(drag < -width / 2)
    setDrag(0)
  }

  const shift = drag !== 0 ? drag : open ? -width : 0

  return (
    <div className={cx('relative flex overflow-hidden rounded-lg', className)}>
      <button
        type="button"
        onClick={() => {
          setOpen(false)
          onAction()
        }}
        style={{ width }}
        className={cx(
          'absolute inset-y-0 right-0 cursor-pointer border-none px-md text-xs font-bold',
          INTENT_SOLID[intent],
        )}
      >
        {actionLabel}
      </button>

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          transform: `translateX(${shift}px)`,
          // Durante el arrastre no hay transición: el contenido tiene que
          // seguir al dedo. Al soltar, sí.
          transition: drag !== 0 ? 'none' : 'transform var(--consus-dur-normal) var(--consus-ease-standard)',
          // Deja pasar el scroll vertical al contenedor y se queda con el
          // horizontal. Sin esto, el navegador cancela el gesto apenas
          // detecta cualquier componente vertical.
          touchAction: 'pan-y',
        }}
        className="relative z-[1] flex-1 bg-surface"
      >
        {children}
      </div>
    </div>
  )
}
