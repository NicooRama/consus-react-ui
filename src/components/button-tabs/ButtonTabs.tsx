import { useRef, type ComponentPropsWithoutRef, type KeyboardEvent, type ReactNode } from 'react'

import { Button, type ButtonProps } from '../button/Button'
import { cx } from '../../utils/cx'
import type { ConsusRender } from '../../utils/types'

export interface ButtonTabsProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  /** Ancho mínimo de columna en px antes de envolver. */
  minWidth?: number
  items: T[]
  selected?: T
  /** Clave a leer de cada item, o una función de render. */
  render?: ConsusRender<T>
  buttonProps?: Partial<ButtonProps>
  onClick: (item: T) => void
  /** Nombre accesible del grupo. Sin esto el lector no dice de qué es la selección. */
  'aria-label'?: string
}

/** `normalizeDisplay` inlineado: convierte una clave/función en función de render. */
function normalizeDisplay<T>(render?: ConsusRender<T>): (item: T) => ReactNode {
  return (item: T) => {
    if (typeof render === 'function') return render(item)
    if (render) return (item as Record<string, ReactNode>)[render]
    return item as ReactNode
  }
}

/**
 * Fila de botones que actúan como selector único (segmented control).
 *
 * ─── Por qué NO usa `role="tablist"` ─────────────────────────────────────────
 * `role="tab"` promete que existe un `role="tabpanel"` asociado por
 * `aria-controls`. Este componente solo emite `onClick(item)`: quien lo usa
 * decide qué hacer, y en general no hay paneles. Declarar `tab` sin `tabpanel`
 * le miente al lector de pantalla.
 *
 * En su lugar es un grupo de botones con `aria-pressed`, que es exactamente lo
 * que son. Si tu caso sí tiene paneles, envolvé vos el `role="tablist"` y pasá
 * `aria-controls` por `buttonProps`.
 *
 * ─── Teclado ─────────────────────────────────────────────────────────────────
 * Roving focus con flechas: el grupo entero ocupa UNA parada de tabulación y
 * dentro se navega con ←→. Con 8 opciones, la alternativa (8 paradas de Tab)
 * obliga a atravesarlas todas para llegar a lo que sigue.
 */
export const ButtonTabs = <T,>({
  minWidth = 140,
  items,
  selected,
  render,
  className = '',
  onClick,
  buttonProps = {},
  ...props
}: ButtonTabsProps<T>) => {
  const display = normalizeDisplay(render)
  const isActive = (item: T) => item === selected
  const refs = useRef<Array<HTMLButtonElement | null>>([])

  const selectedIndex = items.findIndex(isActive)
  /** Si no hay selección, la primera opción es la que recibe el foco al entrar. */
  const focusableIndex = selectedIndex >= 0 ? selectedIndex : 0

  const handleKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = items.length - 1
    let next: number | null = null

    // Se envuelve en los extremos: es lo que espera quien navega un grupo.
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last

    if (next === null) return
    event.preventDefault()
    refs.current[next]?.focus()
    const item = items[next]
    if (item !== undefined) onClick(item)
  }

  return (
    <div
      role="group"
      className={cx('grid gap-0.5', className)}
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minWidth}px, 1fr))` }}
      {...props}
    >
      {items.map((item, index) => (
        <Button
          key={index}
          ref={(el) => {
            refs.current[index] = el
          }}
          onClick={() => onClick(item)}
          onKeyDown={handleKeyDown(index)}
          pressed={isActive(item)}
          // Roving tabindex: solo una parada de Tab para todo el grupo.
          tabIndex={index === focusableIndex ? 0 : -1}
          className="m-0"
          {...buttonProps}
        >
          {display(item)}
        </Button>
      ))}
    </div>
  )
}
