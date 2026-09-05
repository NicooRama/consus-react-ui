import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Kbd } from '../kbd/Kbd'
import { useModalDialog } from '../overlay/useModalDialog'

export interface Command {
  id: string
  label: string
  /** Agrupa en la lista: "Acciones", "Navegar", "Preferencias". */
  group?: string
  /** Atajo directo, si lo tiene. Se muestra a la derecha. */
  hint?: string
  icon?: ReactNode
  /** Palabras que también encuentran este comando sin estar en la etiqueta. */
  keywords?: string[]
  onRun: () => void
}

export interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  commands: Command[]
  placeholder?: string
  /** Qué mostrar cuando no hay coincidencias. */
  emptyTitle?: string
  emptyHint?: string
  label?: string
  className?: string
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    // Sin esto, "practica" no encuentra "práctica" — que es la mitad de lo que
    // se escribe cuando se tipea rápido en español.
    .replace(/[̀-ͯ]/g, '')

/**
 * Paleta de comandos.
 *
 * ─── Es un acelerador, nunca el único camino ─────────────────────────────────
 * Todo lo que está acá tiene que existir también en la interfaz. La paleta se
 * descubre sabiendo que existe, así que una acción que solo viva acá es una
 * acción que la mayoría no va a encontrar nunca.
 *
 * ─── Por qué muestra los atajos ──────────────────────────────────────────────
 * La columna de la derecha enseña el atajo directo mientras se usa la paleta.
 * Es cómo se pasa de buscar a recordar: la paleta se vuelve innecesaria para
 * los comandos que uno repite, que es exactamente lo que se quiere.
 *
 * ─── Foco ────────────────────────────────────────────────────────────────────
 * El foco se queda en el input y la posición viaja por `aria-activedescendant`.
 * Mover el foco a cada resultado obligaría a devolverlo al input en cada tecla
 * para poder seguir escribiendo.
 */
export const CommandPalette = ({
  open,
  onClose,
  commands,
  placeholder = 'Buscar comandos…',
  emptyTitle = 'Sin resultados',
  emptyHint = 'Probá con otras palabras.',
  label = 'Paleta de comandos',
  className = '',
}: CommandPaletteProps) => {
  const listId = useId()
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const { ref, dialogProps } = useModalDialog({ open, onClose })

  const results = useMemo(() => {
    const q = normalize(query.trim())
    if (q === '') return commands
    return commands.filter((command) =>
      [command.label, command.group ?? '', ...(command.keywords ?? [])].some((text) =>
        normalize(text).includes(q),
      ),
    )
  }, [commands, query])

  // La consulta cambia la lista, así que el cursor vuelve arriba: dejarlo en la
  // posición 4 después de filtrar lo deja apuntando a otro comando.
  useEffect(() => setCursor(0), [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      // El `<dialog>` enfoca su primer elemento tabulable, pero el efecto que
      // lo abre corre en el mismo ciclo: el foco se pide después.
      const id = requestAnimationFrame(() => inputRef.current?.focus())
      return () => cancelAnimationFrame(id)
    }
    return undefined
  }, [open])

  const run = (command: Command | undefined) => {
    if (command === undefined) return
    onClose()
    command.onRun()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setCursor((c) => (results.length === 0 ? 0 : (c + 1) % results.length))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setCursor((c) => (results.length === 0 ? 0 : (c - 1 + results.length) % results.length))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(results[cursor])
    }
  }

  return (
    <dialog
      ref={ref}
      aria-label={label}
      {...dialogProps}
      className={cx('consus-dialog consus-dialog-palette', className)}
    >
      <div className="flex items-center gap-2.5 border-b border-line-muted p-3.5">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="flex-none text-fg-subtle"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded
          aria-controls={listId}
          aria-activedescendant={results[cursor] === undefined ? undefined : `${listId}-${cursor}`}
          aria-label={label}
          autoComplete="off"
          placeholder={placeholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 border-none bg-transparent text-md text-fg outline-none"
        />
        <Kbd className="flex-none">Esc</Kbd>
      </div>

      <div id={listId} role="listbox" aria-label={label} className="max-h-[340px] overflow-auto p-1.5">
        {results.map((command, index) => (
          <button
            key={command.id}
            type="button"
            role="option"
            id={`${listId}-${index}`}
            aria-selected={index === cursor}
            onClick={() => run(command)}
            onMouseEnter={() => setCursor(index)}
            className={cx(
              'flex w-full cursor-pointer items-center gap-md rounded-md border-none px-md py-2.5',
              'text-left text-sm text-fg',
              index === cursor ? 'bg-brand-soft' : 'bg-transparent',
            )}
          >
            {command.icon !== undefined && (
              <span aria-hidden="true" className="flex-none text-fg-subtle">
                {command.icon}
              </span>
            )}
            <span className="min-w-0 flex-1 truncate">{command.label}</span>
            {command.group !== undefined && (
              <span className="flex-none text-xxs font-semibold text-fg-subtle">{command.group}</span>
            )}
            {command.hint !== undefined && <Kbd className="flex-none">{command.hint}</Kbd>}
          </button>
        ))}

        {results.length === 0 && (
          <div className="flex flex-col gap-0.5 px-md py-6 text-center">
            <span className="text-sm font-bold">{emptyTitle}</span>
            <span className="text-xs text-fg-muted">{emptyHint}</span>
          </div>
        )}
      </div>
    </dialog>
  )
}
