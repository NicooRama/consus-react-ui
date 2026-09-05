import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface TabItem {
  id: string
  label: ReactNode
  /** Contador al lado de la etiqueta. `0` se muestra; `undefined` no. */
  badge?: number | string
  disabled?: boolean
}

export interface TabsProps {
  items: TabItem[]
  /** Id de la pestaña activa. El componente es controlado. */
  value: string
  onChange: (id: string) => void
  /** Nombre del grupo. Obligatorio: puede haber más de un tablist por página. */
  label: string
  /** El panel. Va dentro del mismo componente para poder cablear el ARIA. */
  children?: ReactNode
  className?: string
}

/**
 * Pestañas.
 *
 * ─── Por qué el teclado no es Tab ────────────────────────────────────────────
 * Un `tablist` se recorre con las flechas, no con Tab: la lista entera ocupa
 * UNA parada de tabulación y desde ahí Tab salta al panel. Con cada pestaña
 * tabulable, llegar al contenido de la quinta pestaña cuesta cinco pulsaciones
 * y quien navega por teclado recorre la barra completa cada vez.
 *
 * Es el patrón de foco móvil de APG: solo la activa tiene `tabIndex={0}`.
 *
 * ─── El contador va adentro ──────────────────────────────────────────────────
 * Dentro del `<button>` y no al lado: forma parte del nombre accesible de la
 * pestaña ("Promos 3"), y afuera sería un número suelto sin dueño.
 */
export const Tabs = ({ items, value, onChange, label, children, className = '' }: TabsProps) => {
  const baseId = useId()
  const listRef = useRef<HTMLDivElement>(null)

  const enabled = items.filter((item) => item.disabled !== true)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const KEYS = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
    if (!KEYS.includes(event.key)) return
    event.preventDefault()

    const current = enabled.findIndex((item) => item.id === value)
    const last = enabled.length - 1
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? last
          : event.key === 'ArrowRight'
            ? (current + 1) % enabled.length
            : (current - 1 + enabled.length) % enabled.length

    const target = enabled[next]
    if (target === undefined) return
    onChange(target.id)
    // El foco sigue a la selección: en este patrón activar y enfocar es lo
    // mismo, así que dejar el foco atrás desincroniza lo que se ve de lo que
    // el lector anuncia.
    listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${baseId}-tab-${target.id}`)}`)?.focus()
  }

  const active = items.find((item) => item.id === value)

  return (
    <div className={cx('flex flex-col', className)}>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex items-stretch gap-1 border-b border-line-muted px-md"
      >
        {items.map((item) => {
          const selected = item.id === value
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => onChange(item.id)}
              className={cx(
                '-mb-px inline-flex h-[46px] cursor-pointer items-center gap-sm border-none px-md',
                'border-b-2 bg-transparent text-sm',
                'transition-colors duration-[var(--consus-dur-fast)]',
                'disabled:cursor-not-allowed disabled:text-fg-disabled',
                selected
                  ? 'border-b-brand-solid font-bold text-fg'
                  : 'border-b-transparent font-semibold text-fg-muted enabled:hover:border-b-line enabled:hover:text-fg',
              )}
            >
              {item.label}
              {/* El espacio es explícito: JSX descarta el salto de línea, así
                  que sin esto el nombre accesible sale "Precios8". */}
              {item.badge !== undefined && ' '}
              {item.badge !== undefined && (
                <span
                  className={cx(
                    'min-w-5 rounded-full px-1.5 py-px text-center text-[10px] font-bold',
                    selected ? 'bg-brand-soft text-brand-fg' : 'bg-surface-sunken text-fg-muted',
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {active !== undefined && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${active.id}`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          /*
           * El panel es tabulable aunque no tenga controles: si no, después de
           * elegir una pestaña con las flechas, Tab salta por encima del
           * contenido que se acaba de revelar.
           */
          tabIndex={0}
          className="p-lg"
        >
          {children}
        </div>
      )}
    </div>
  )
}
