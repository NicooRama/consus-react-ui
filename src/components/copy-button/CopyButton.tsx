import { forwardRef, useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface CopyButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'value' | 'onClick'> {
  /** Lo que se copia. */
  value: string
  /** Lo que se ve; por defecto, el mismo valor. Se corta con "…" si no entra. */
  children?: ReactNode
  /** Monoespaciada, para ids y códigos donde importa cada carácter. */
  mono?: boolean
  copyLabel?: string
  copiedLabel?: string
  /** Cuánto dura el "Copiado" antes de volver. */
  resetAfterMs?: number
  onCopied?: (value: string) => void
}

/**
 * Un valor que se copia con un click: un id, un código de pedido, un link.
 *
 * El valor queda a la vista y la acción al lado, en vez de un ícono solo: así
 * se sabe QUÉ se va a copiar antes de hacerlo. Al copiar, el rótulo cambia a
 * "Copiado" en una región `status`, que es la única confirmación que le llega a
 * un lector de pantalla.
 */
export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(function CopyButton(
  {
    value,
    children,
    mono = false,
    copyLabel = 'Copiar',
    copiedLabel = 'Copiado',
    resetAfterMs = 1500,
    onCopied,
    className = '',
    ...props
  },
  ref,
) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // sin permiso de portapapeles no hay nada que confirmar
      return
    }
    setCopied(true)
    onCopied?.(value)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), resetAfterMs)
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={copy}
      title={`${copyLabel}: ${value}`}
      className={cx(
        'inline-flex max-w-full min-w-0 cursor-pointer items-center gap-xs border-0 bg-transparent p-0 text-xs text-fg-muted',
        'hover:text-brand-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-solid',
        className,
      )}
      {...props}
    >
      <span className={cx('truncate', mono && 'font-mono')}>{children ?? value}</span>
      <span role="status" className="flex-none text-xxs font-bold text-brand-fg">
        {copied ? copiedLabel : copyLabel}
      </span>
    </button>
  )
})
