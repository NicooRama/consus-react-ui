import { cloneElement, useEffect, useId, useState, type ReactElement } from 'react'
import { Tooltip } from 'react-tooltip'

export interface WithTooltipProps {
  /** Id compartido entre el tooltip y su ancla. Opcional desde v5. */
  tooltipId?: string
  /**
   * Contenido. Solo texto: un tooltip no puede contener elementos interactivos
   * (no hay forma de llegar a ellos con el teclado sin que el tooltip se cierre).
   * Si hace falta un link o un botón adentro, el patrón correcto es un Popover.
   */
  content: string
  children: ReactElement
  /** Ancho máximo. Los números se interpretan en px. */
  maxWidth?: number | string
  /** Lados lógicos: se invierten solos en RTL. */
  placement?: 'top' | 'bottom' | 'start' | 'end'
  /** Retardo de apertura por hover. El foco por teclado abre sin retardo. */
  openDelay?: number
  /**
   * Retardo de cierre. No baja de 100ms a propósito: es lo que le da tiempo al
   * puntero a viajar del ancla al tooltip (WCAG 1.4.13, "sobrevolable").
   */
  closeDelay?: number
  disabled?: boolean
}

const PLACEMENTS = {
  top: 'top',
  bottom: 'bottom',
  start: 'left',
  end: 'right',
} as const

const toDimension = (value: number | string): string =>
  typeof value === 'number' ? `${value}px` : value

/**
 * Adjunta un tooltip a un único elemento.
 *
 * ─── Lo que faltaba en v4 ────────────────────────────────────────────────────
 * `cloneElement` inyectaba `data-tooltip-id`/`data-tooltip-content` y nada más:
 *
 *   · sin `aria-describedby`, el lector de pantalla nunca leía el contenido;
 *   · `z-index: 2` hardcodeado lo dejaba DEBAJO de modales y dropdowns;
 *   · solo se abría con hover → inaccesible por teclado;
 *   · no se cerraba con Escape ni se podía sobrevolar (los tres requisitos de
 *     WCAG 1.4.13 incumplidos).
 *
 * ─── Cuándo NO usarlo ────────────────────────────────────────────────────────
 * Un tooltip es refuerzo, nunca información esencial: en pantallas táctiles no
 * existe el hover y ese contenido simplemente no está. Si el dato hace falta
 * para completar la tarea, va en `helperText` visible.
 *
 * Tampoco sobre un elemento `disabled`: un `<button disabled>` no emite eventos
 * de puntero ni recibe foco. Para explicar por qué algo está deshabilitado, usar
 * `aria-disabled` en vez de `disabled` (ver `Button`).
 */
export const WithTooltip = ({
  tooltipId,
  content,
  maxWidth = 260,
  placement = 'top',
  openDelay = 400,
  closeDelay = 150,
  disabled = false,
  children,
}: WithTooltipProps) => {
  const reactId = useId()
  const id = tooltipId ?? reactId
  const [open, setOpen] = useState(false)

  if (import.meta.env?.DEV && typeof content !== 'string') {
    console.error(
      '[consus-ui] <WithTooltip content> debe ser texto. Para contenido con links o botones usá un Popover con role="dialog".',
    )
  }

  /** Descartable: Escape cierra sin mover el foco (WCAG 1.4.13). */
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (disabled) return children

  const anchor = cloneElement(children, {
    'data-tooltip-id': id,
    // Es lo que hace que el lector de pantalla lo lea. Sin esto el tooltip es
    // puramente visual.
    'aria-describedby': id,
  } as Partial<Record<string, string>>)

  return (
    <>
      {anchor}
      <Tooltip
        id={id}
        role="tooltip"
        content={content}
        place={PLACEMENTS[placement]}
        delayShow={openDelay}
        // Persistente y sobrevolable: no se cierra solo por tiempo, y `clickable`
        // permite que el puntero entre al tooltip sin que desaparezca.
        delayHide={Math.max(closeDelay, 100)}
        clickable
        isOpen={open}
        setIsOpen={setOpen}
        // El foco de teclado abre el tooltip, no solo el hover.
        openEvents={{ mouseenter: true, focus: true }}
        closeEvents={{ mouseleave: true, blur: true }}
        className="!text-xxs !rounded-md !px-2 !py-1 text-center"
        style={{
          maxWidth: toDimension(maxWidth),
          // v4 tenía `z-index: 2`: quedaba debajo de modal (1100) y popover (1200).
          zIndex: 'var(--consus-z-tooltip)' as unknown as number,
          background: 'var(--consus-tooltip-bg)',
          color: 'var(--consus-tooltip-fg)',
        }}
      />
    </>
  )
}
