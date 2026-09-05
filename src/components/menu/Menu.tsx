import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'

import { cx } from '../../utils/cx'

export interface MenuItem {
  id: string
  label: ReactNode
  icon?: ReactNode
  onSelect: () => void
  disabled?: boolean
  /**
   * Acción destructiva.
   *
   * Se pinta en rojo Y se empuja al final detrás de un separador. Lo segundo
   * importa más que lo primero: el color no protege contra un click apurado,
   * la distancia sí.
   */
  destructive?: boolean
}

export interface MenuProps {
  /** El disparador. Recibe las props de ARIA y el manejo de apertura. */
  trigger: (props: {
    'aria-haspopup': 'menu'
    'aria-expanded': boolean
    'aria-controls': string
    onClick: () => void
    ref: (node: HTMLButtonElement | null) => void
  }) => ReactNode
  items: MenuItem[]
  /** Nombre del menú para el lector. */
  label: string
  /** Alineación respecto del disparador. */
  align?: 'start' | 'end'
  className?: string
}

/**
 * Menú de acciones colgado de un disparador.
 *
 * ─── Por qué no es un `<select>` ─────────────────────────────────────────────
 * Un `select` elige un valor; esto ejecuta acciones. La diferencia es real para
 * un lector: `role="menu"` se anuncia como "menú" y sus hijos como elementos
 * que se activan, no como opciones de las que hay una elegida.
 *
 * ─── Teclado ─────────────────────────────────────────────────────────────────
 * Las flechas recorren, Home/End van a los extremos, Escape cierra devolviendo
 * el foco al disparador. Ese último detalle es el que más se olvida: sin él, al
 * cerrar el menú el foco vuelve al `<body>` y quien navega por teclado tiene
 * que recorrer la página entera para volver a donde estaba.
 *
 * Los deshabilitados se saltean al navegar, pero siguen en el árbol: sacarlos
 * esconde que la acción existe.
 */
export const Menu = ({ trigger, items, label, align = 'start', className = '' }: MenuProps) => {
  const menuId = useId()
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(0)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Las destructivas van al final sin que el llamador tenga que ordenarlas:
  // dejarlo librado a cada pantalla es cómo terminan mezcladas.
  const ordered = [
    ...items.filter((item) => item.destructive !== true),
    ...items.filter((item) => item.destructive === true),
  ]
  const firstDestructive = ordered.findIndex((item) => item.destructive === true)

  const selectable = ordered.map((item, index) => ({ item, index })).filter((x) => x.item.disabled !== true)

  const close = (restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }

  /** Un click afuera cierra. Se escucha en captura para ganarle a un `stopPropagation`. */
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (menuRef.current?.contains(target) === true) return
      if (triggerRef.current?.contains(target) === true) return
      setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [open])

  useEffect(() => {
    if (!open) return
    const first = selectable[0]
    if (first !== undefined) setCursor(first.index)
    // El foco entra al CONTENEDOR, no al primer ítem: la posición se comunica
    // con `aria-activedescendant`. Mover el foco real en cada flecha hace que
    // varios lectores relean el menú entero.
    menuRef.current?.focus()
    // `selectable` se recalcula en cada render; la dependencia es la apertura.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const move = (delta: number) => {
    const positions = selectable.map((x) => x.index)
    if (positions.length === 0) return
    const at = positions.indexOf(cursor)
    const next = positions[(at + delta + positions.length) % positions.length]
    if (next !== undefined) setCursor(next)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        move(1)
        break
      case 'ArrowUp':
        event.preventDefault()
        move(-1)
        break
      case 'Home':
        event.preventDefault()
        setCursor(selectable[0]?.index ?? 0)
        break
      case 'End':
        event.preventDefault()
        setCursor(selectable[selectable.length - 1]?.index ?? 0)
        break
      case 'Escape':
        event.preventDefault()
        close()
        break
      case 'Enter':
      case ' ': {
        event.preventDefault()
        const item = ordered[cursor]
        if (item !== undefined && item.disabled !== true) {
          close()
          item.onSelect()
        }
        break
      }
      default:
        break
    }
  }

  return (
    <div className={cx('relative inline-flex', className)}>
      {trigger({
        'aria-haspopup': 'menu',
        'aria-expanded': open,
        'aria-controls': menuId,
        onClick: () => setOpen((previous) => !previous),
        ref: (node) => {
          triggerRef.current = node
        },
      })}

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={label}
          aria-activedescendant={`${menuId}-${cursor}`}
          tabIndex={-1}
          onKeyDown={onKeyDown}
          className={cx(
            'absolute top-full z-[var(--consus-z-popover)] mt-1 flex w-[250px] flex-col',
            'rounded-lg border border-line-muted bg-surface p-1 shadow-3',
            align === 'end' ? 'right-0' : 'left-0',
          )}
        >
          {ordered.map((item, index) => (
            <div key={item.id} className="contents">
              {index === firstDestructive && firstDestructive > 0 && (
                <span role="separator" className="mx-1.5 my-1 h-px bg-line-muted" />
              )}
              <button
                type="button"
                role="menuitem"
                id={`${menuId}-${index}`}
                disabled={item.disabled}
                onClick={() => {
                  close()
                  item.onSelect()
                }}
                onMouseEnter={() => item.disabled !== true && setCursor(index)}
                className={cx(
                  'flex cursor-pointer items-center gap-2.5 rounded-md border-none px-2.5 py-2.5',
                  'bg-transparent text-left text-sm',
                  'disabled:cursor-not-allowed disabled:text-fg-disabled',
                  item.destructive === true ? 'font-semibold text-danger-fg' : 'text-fg',
                  index === cursor &&
                    (item.destructive === true ? 'bg-danger-soft' : 'bg-neutral-plain-hover'),
                )}
              >
                {item.icon !== undefined && (
                  <span className="flex-none text-fg-subtle">{item.icon}</span>
                )}
                {item.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
