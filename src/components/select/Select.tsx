import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'

import type { ConsusRender } from '../../utils/types'
import type { InputSize } from '../input/Input'
import { cx } from '../../utils/cx'

export interface SelectProps<T = unknown> {
  className?: string
  /** Texto que precede al valor seleccionado. */
  pretext?: string
  items: T[]
  selected: T | null | undefined
  placeholder?: string
  onChange: (item: T) => void
  /** Se llama con el estado abierto/cerrado cada vez que se activa el trigger. */
  onClick?: (showOptions: boolean) => void
  /** Clave a leer de cada item, o una función de render. */
  render?: ConsusRender<T>
  id?: string
  size?: InputSize
  /** Nombre accesible. Obligatorio si no hay un `<label>` asociado. */
  'aria-label'?: string
  'aria-labelledby'?: string
  /**
   * Ayuda o error asociados, normalmente puestos por `Field`.
   *
   * Sin esto, un `Select` dentro de un `Field` mostraba el mensaje pero no lo
   * anunciaba: el nodo existía y nadie lo apuntaba.
   */
  'aria-describedby'?: string
  disabled?: boolean
  invalid?: boolean

  /** @deprecated La altura sale de los tokens de control. Se ignora. */
  minHeight?: number
}

/** Convierte un `ConsusRender` (clave o función) en función de render. */
function normalizeDisplay<T>(render: ConsusRender<T> | undefined): (item: T) => React.ReactNode {
  if (typeof render === 'function') return render
  if (typeof render === 'string')
    return (item: T) => (item as Record<string, React.ReactNode>)[render]
  return (item: T) => item as React.ReactNode
}

/** Texto plano de un item, para la búsqueda por letra. */
const toSearchText = (node: React.ReactNode): string =>
  typeof node === 'string' || typeof node === 'number' ? String(node).toLowerCase() : ''

/*
 * El padding sale de los mismos tokens que `.consus-field`, no de utilities con
 * el valor escrito a mano: el trigger tiene que leerse como un input, y con dos
 * fuentes de verdad ya se habían separado — el Select traía más aire horizontal
 * que el Input del mismo tamaño.
 */
const TRIGGER_SIZES: Record<InputSize, string> = {
  sm: 'min-h-[var(--consus-control-h-sm)] px-[var(--consus-field-px-sm)] py-[var(--consus-field-py-sm)] text-xs',
  md: 'min-h-[var(--consus-control-h-md)] px-[var(--consus-field-px-md)] py-[var(--consus-field-py-md)] text-sm',
  lg: 'min-h-[var(--consus-control-h-lg)] px-[var(--consus-field-px-lg)] py-[var(--consus-field-py-lg)] text-md',
}

/**
 * Select de una sola opción.
 *
 * ─── Qué se arregló ──────────────────────────────────────────────────────────
 * v4 armaba el control con `<button>`s sueltos, sin ninguna semántica de select:
 *
 *   · el trigger no tenía `role="combobox"`, `aria-expanded` ni `aria-controls`,
 *     así que el lector lo anunciaba como un botón cualquiera;
 *   · la lista no era un `listbox` ni sus items `option`, y no había
 *     `aria-selected`: era imposible saber qué estaba elegido;
 *   · no cerraba con Escape ni al hacer click afuera;
 *   · sin Home/End ni búsqueda por letra;
 *   · al cerrar, el foco quedaba perdido en vez de volver al trigger;
 *   · estado duplicado (`useState(selected)` + `useEffect`), el mismo bug que
 *     tenía `Checkbox`: si el padre rechazaba el cambio, la UI mostraba otra cosa.
 *
 * ─── Patrón ──────────────────────────────────────────────────────────────────
 * Es el "select-only combobox" de las APG: el foco NUNCA sale del trigger, y la
 * opción resaltada se comunica con `aria-activedescendant`. Mover el foco real
 * dentro de la lista (lo que hacía v4) obliga a hacer malabares para devolverlo
 * y rompe la relación entre el control y su label.
 */
export function Select<T = unknown>({
  className = '',
  pretext = '',
  items,
  selected,
  placeholder,
  onChange,
  onClick,
  render,
  id,
  size = 'md',
  disabled = false,
  invalid = false,
  minHeight: _minHeight,
  ...aria
}: SelectProps<T>) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const searchRef = useRef({ query: '', timer: 0 })

  const reactId = useId()
  const baseId = id ?? reactId
  const listId = `${baseId}-listbox`
  const optionId = (index: number) => `${baseId}-option-${index}`

  const display = normalizeDisplay(render)
  const hasSelection = selected !== null && selected !== undefined
  const selectedIndex = hasSelection ? items.indexOf(selected as T) : -1

  if (import.meta.env?.DEV && !aria['aria-label'] && !aria['aria-labelledby']) {
    console.error(
      '[consus-ui] <Select> sin nombre accesible. Pasá `aria-label`, o `aria-labelledby` apuntando a su label.',
    )
  }

  const close = useCallback((returnFocus = true) => {
    setOpen(false)
    setActiveIndex(-1)
    if (returnFocus) triggerRef.current?.focus()
  }, [])

  /** Click afuera cierra. v4 dejaba la lista abierta indefinidamente. */
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open, close])

  /** Mantiene visible la opción resaltada al navegar con el teclado. */
  useEffect(() => {
    if (!open || activeIndex < 0) return
    const option = listRef.current?.querySelector(
      `#${CSS.escape(`${baseId}-option-${activeIndex}`)}`,
    )
    // Llamada opcional: `scrollIntoView` no existe en jsdom ni en algunos
    // entornos de render no-DOM, y esto es puramente cosmético.
    option?.scrollIntoView?.({ block: 'nearest' })
  }, [open, activeIndex, baseId])

  const openList = (index: number) => {
    onClick?.(true)
    setOpen(true)
    setActiveIndex(index)
  }

  const selectItem = (index: number) => {
    const item = items[index]
    if (item === undefined) return
    onChange(item)
    close()
  }

  /** Búsqueda por letra: escribir "b" salta a la primera opción con esa inicial. */
  const typeahead = (key: string) => {
    window.clearTimeout(searchRef.current.timer)
    searchRef.current.query += key.toLowerCase()
    searchRef.current.timer = window.setTimeout(() => {
      searchRef.current.query = ''
    }, 500)

    const query = searchRef.current.query
    const match = items.findIndex((item) => toSearchText(display(item)).startsWith(query))
    if (match >= 0) {
      if (!open) openList(match)
      else setActiveIndex(match)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = items.length - 1

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (!open) openList(selectedIndex >= 0 ? selectedIndex : 0)
        else setActiveIndex((i) => Math.min(i + 1, last))
        return
      case 'ArrowUp':
        event.preventDefault()
        if (!open) openList(selectedIndex >= 0 ? selectedIndex : last)
        else setActiveIndex((i) => Math.max(i - 1, 0))
        return
      case 'Home':
        if (open) {
          event.preventDefault()
          setActiveIndex(0)
        }
        return
      case 'End':
        if (open) {
          event.preventDefault()
          setActiveIndex(last)
        }
        return
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (!open) openList(selectedIndex >= 0 ? selectedIndex : 0)
        else if (activeIndex >= 0) selectItem(activeIndex)
        return
      case 'Escape':
        if (open) {
          event.preventDefault()
          close()
        }
        return
      case 'Tab':
        // Tab sale del control: se cierra sin robarle el foco al siguiente.
        if (open) close(false)
        return
      default:
        if (event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          event.preventDefault()
          typeahead(event.key)
        }
    }
  }

  return (
    <div ref={rootRef} className={cx('relative flex w-full', className)}>
      <button
        ref={triggerRef}
        type="button"
        id={baseId}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={aria['aria-describedby']}
        disabled={disabled}
        onClick={() => (open ? close(false) : openList(selectedIndex >= 0 ? selectedIndex : 0))}
        onKeyDown={handleKeyDown}
        className={cx(
          'relative flex w-full items-center justify-between gap-2 rounded-md border text-start',
          'border-[var(--consus-field-border)] bg-[var(--consus-field-bg)] text-fg',
          'transition-[border-color] duration-[var(--consus-dur-fast)]',
          'enabled:cursor-pointer enabled:hover:border-[var(--consus-field-border-hover)]',
          'aria-expanded:border-[var(--consus-field-border-focus)]',
          'aria-[invalid=true]:border-[var(--consus-field-border-invalid)]',
          'disabled:cursor-not-allowed disabled:bg-disabled disabled:text-fg-disabled',
          TRIGGER_SIZES[size],
        )}
        {...aria}
      >
        <span className="min-w-0 flex-1 truncate">
          {hasSelection ? (
            <span className="flex gap-1">
              {pretext && <span>{pretext}</span>}
              {display(selected as T)}
            </span>
          ) : (
            <span className="text-[var(--consus-field-placeholder)]">{placeholder}</span>
          )}
        </span>
        <FontAwesomeIcon
          icon={faChevronDown}
          aria-hidden="true"
          className={cx(
            'shrink-0 text-brand-fg transition-transform duration-[var(--consus-dur-fast)]',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          data-testid="select-options"
          aria-labelledby={baseId}
          className={cx(
            'absolute top-full z-[var(--consus-z-popover)] mt-1 max-h-38 w-full overflow-auto',
            'rounded-md border border-[var(--consus-field-border)] bg-surface-raised py-1',
            'shadow-[var(--consus-shadow-2)]',
          )}
        >
          {items.map((item, index) => (
            <li
              key={index}
              id={optionId(index)}
              role="option"
              aria-selected={index === selectedIndex}
              data-testid={`option-${index}`}
              // `preventDefault` en pointerdown evita que el navegador saque el
              // foco del trigger antes de que corra el onClick.
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => selectItem(index)}
              onPointerEnter={() => setActiveIndex(index)}
              className={cx(
                'cursor-pointer px-3 py-1.5 text-sm',
                // Ternario: `.text-fg` se emite después de `.text-brand-fg`, así
                // que juntas el resalte no cambiaba el color del texto.
                index === activeIndex ? 'bg-brand-soft text-brand-fg' : 'text-fg',
                index === selectedIndex && 'font-semibold',
              )}
            >
              {display(item)}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
