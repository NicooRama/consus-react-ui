import {
  forwardRef,
  useRef,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'

import { cx } from '../../utils/cx'

export type TagIntent = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'
export type TagVariant = 'soft' | 'outline'
export type TagSize = 'sm' | 'md'

export interface TagProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  intent?: TagIntent
  /**
   * Nunca `solid`. En v4 el texto era `color: white` fijo, y con el default
   * (`colors.tag`, un gris muy claro) el contraste era ~1.2:1 — ilegible.
   * Los pares soft/outline están validados contra su `fg`.
   */
  variant?: TagVariant
  size?: TagSize
  /** Estado seleccionado. Emite `aria-pressed` cuando el tag es interactivo. */
  selected?: boolean
  /** Muestra la "×" de quitar. Requiere `removeLabel`. */
  onRemove?: () => void
  /** Nombre accesible del botón de quitar, p. ej. "Quitar filtro Categoría". */
  removeLabel?: string
  children?: ReactNode

  /** @deprecated Usar `selected`. */
  active?: boolean
}

const SIZES: Record<TagSize, string> = {
  sm: 'text-xs gap-1 ps-2 pe-2 py-0.5',
  md: 'text-sm gap-1.5 ps-2.5 pe-2.5 py-1',
}

/* Clases literales completas: el scanner de Tailwind no resuelve interpolaciones. */
const SOFT: Record<TagIntent, string> = {
  neutral: 'bg-neutral-soft text-neutral-fg',
  brand: 'bg-brand-soft text-brand-fg',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  danger: 'bg-danger-soft text-danger-fg',
  info: 'bg-info-soft text-info-fg',
}

const OUTLINE: Record<TagIntent, string> = {
  neutral: 'bg-transparent border border-neutral-line text-neutral-fg',
  brand: 'bg-transparent border border-brand-line text-brand-fg',
  success: 'bg-transparent border border-success-line text-success-fg',
  warning: 'bg-transparent border border-warning-line text-warning-fg',
  danger: 'bg-transparent border border-danger-line text-danger-fg',
  info: 'bg-transparent border border-info-line text-info-fg',
}

/* v4 calculaba el hover con `darken(0.1, …)`, que congelaba un hex y no se
 * invertía en dark mode. Ahora es un token. */
const HOVER: Record<TagIntent, string> = {
  neutral: 'enabled:hover:bg-neutral-soft-hover',
  brand: 'enabled:hover:bg-brand-soft-hover',
  success: 'enabled:hover:bg-success-soft-hover',
  warning: 'enabled:hover:bg-warning-soft-hover',
  danger: 'enabled:hover:bg-danger-soft-hover',
  info: 'enabled:hover:bg-info-soft-hover',
}

const SELECTED: Record<TagIntent, string> = {
  neutral: 'bg-neutral-soft-hover ring-1 ring-neutral-line',
  brand: 'bg-brand-soft-hover ring-1 ring-brand-line',
  success: 'bg-success-soft-hover ring-1 ring-success-line',
  warning: 'bg-warning-soft-hover ring-1 ring-warning-line',
  danger: 'bg-danger-soft-hover ring-1 ring-danger-line',
  info: 'bg-info-soft-hover ring-1 ring-info-line',
}

const VARIANTS: Record<TagVariant, Record<TagIntent, string>> = { soft: SOFT, outline: OUTLINE }

/**
 * Metadato: filtro, etiqueta, chip. A diferencia de `Badge`, puede ser
 * interactivo y removible.
 *
 * Sin `onClick` ni `onRemove` renderiza un `<span>`, no un `<button>`: en v4
 * siempre era un `<button>`, así que un tag puramente informativo entraba en el
 * orden de tabulación y el lector lo anunciaba como accionable sin serlo.
 */
export const Tag = forwardRef<HTMLButtonElement, TagProps>(function Tag(
  {
    intent,
    variant = 'soft',
    size = 'md',
    selected,
    onRemove,
    removeLabel,
    active,
    className = '',
    onClick,
    onKeyDown,
    disabled,
    children,
    type = 'button',
    ...props
  },
  ref,
) {
  const rootRef = useRef<HTMLElement>(null)
  const resolvedIntent = intent ?? 'neutral'
  const isSelected = selected ?? active
  const isInteractive = !!onClick
  const isRemovable = !!onRemove

  if (import.meta.env?.DEV && isRemovable && !removeLabel) {
    console.error(
      '[consus-ui] <Tag onRemove> necesita `removeLabel`: una "×" sin nombre accesible no dice qué se quita.',
    )
  }

  /**
   * Antes de quitar, mueve el foco al tag siguiente (o al anterior si era el
   * último). Es el fallo más común de los grupos de chips: al desmontarse el
   * elemento enfocado el foco cae al `<body>` y quien navega por teclado pierde
   * por completo el lugar donde estaba.
   */
  const removeAndMoveFocus = () => {
    const root = rootRef.current
    const sibling = (root?.nextElementSibling ?? root?.previousElementSibling) as HTMLElement | null
    onRemove?.()
    if (!sibling) return
    // El hermano puede ser el shell `<span>` de otro tag: el destino real del
    // foco es su botón interno.
    const focusable = sibling.matches('button') ? sibling : sibling.querySelector('button')
    focusable?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (isRemovable && (event.key === 'Delete' || event.key === 'Backspace')) {
      event.preventDefault()
      removeAndMoveFocus()
      return
    }
    onKeyDown?.(event as KeyboardEvent<HTMLButtonElement>)
  }

  const shell = cx(
    'inline-flex items-center align-middle rounded-sm font-medium leading-tight',
    SIZES[size],
    isSelected ? SELECTED[resolvedIntent] : VARIANTS[variant][resolvedIntent],
    className,
  )

  const attachRoot = (node: HTMLElement | null) => {
    ;(rootRef as React.MutableRefObject<HTMLElement | null>).current = node
  }

  const forwardButtonRef = (node: HTMLButtonElement | null) => {
    if (typeof ref === 'function') ref(node)
    else if (ref) ref.current = node
  }

  /**
   * Botón propio, nunca un handler sobre el tag. Anidar un `<button>` dentro de
   * otro es HTML inválido, y con un solo elemento no habría forma de distinguir
   * "seleccionar" de "quitar" usando el teclado.
   */
  const removeButton = isRemovable && (
    <button
      type="button"
      aria-label={removeLabel}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation()
        removeAndMoveFocus()
      }}
      className={cx(
        'relative -me-1 ms-0.5 inline-flex size-4 shrink-0 items-center justify-center',
        'cursor-pointer rounded-full leading-none opacity-70 transition-opacity',
        'enabled:hover:opacity-100 disabled:cursor-not-allowed touch-target',
      )}
    >
      <svg viewBox="0 0 8 8" aria-hidden="true" className="size-2 stroke-current">
        <path d="M1 1l6 6M7 1l-6 6" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    </button>
  )

  // Interactivo Y removible: hacen falta DOS botones hermanos dentro de un shell
  // no interactivo. Es el único armado que no anida controles.
  if (isInteractive && isRemovable) {
    return (
      <span
        ref={attachRoot}
        className={shell}
        onKeyDown={handleKeyDown}
        {...(props as ComponentPropsWithoutRef<'span'>)}
      >
        <button
          ref={forwardButtonRef}
          type={type}
          disabled={disabled}
          aria-pressed={isSelected}
          onClick={onClick}
          className="relative cursor-pointer bg-transparent p-0 text-inherit touch-target"
        >
          {children}
        </button>
        {removeButton}
      </span>
    )
  }

  if (isInteractive) {
    return (
      <button
        ref={(node) => {
          attachRoot(node)
          forwardButtonRef(node)
        }}
        type={type}
        disabled={disabled}
        aria-pressed={isSelected}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        className={cx(shell, 'relative cursor-pointer touch-target', HOVER[resolvedIntent])}
        {...props}
      >
        {children}
      </button>
    )
  }

  return (
    <span
      ref={attachRoot}
      className={shell}
      onKeyDown={isRemovable ? handleKeyDown : undefined}
      {...(props as ComponentPropsWithoutRef<'span'>)}
    >
      {children}
      {removeButton}
    </span>
  )
})
