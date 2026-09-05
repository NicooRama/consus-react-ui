import { type CSSProperties, type FormEvent, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Button } from '../button/Button'
import { Input } from '../input/Input'

/**
 * Lupa por defecto.
 *
 * Va inline y no como icono de una librería de iconos para que el componente no
 * arrastre una dependencia al proyecto que lo consuma: la prop `icon` está para
 * reemplazarla por la del sistema de iconos de cada app.
 */
const SearchIcon = (): ReactNode => (
  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
    <path d="m13.5 13.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  /**
   * Confirmar la búsqueda.
   *
   * Su presencia es lo que decide la forma del componente. Con `onSubmit`, el
   * campo se envuelve en un `<form>` y aparece el botón: es la señal de que hay
   * algo que enviar, y Enter hace lo mismo. Sin él, el filtro es en vivo sobre lo
   * que ya está cargado y no hay nada que confirmar.
   *
   * La diferencia importa: una búsqueda que viaja al servidor en cada tecla
   * dispara un pedido por letra, y los resultados vuelven desordenados.
   */
  onSubmit?: () => void
  submitLabel?: string
  placeholder?: string
  /** Hay una búsqueda en vuelo. Solo se ve cuando la búsqueda se confirma. */
  loading?: boolean
  disabled?: boolean
  /** Ancho del campo arriba del corte mobile; abajo ocupa todo el renglón. */
  width?: number | string
  icon?: ReactNode
  /**
   * Nombre accesible del campo.
   *
   * Por defecto toma el `placeholder`. No alcanza con dejar solo el placeholder:
   * desaparece apenas se escribe, y varias combinaciones de lector no lo anuncian
   * como nombre. Se declara explícito cuando el placeholder es un ejemplo
   * ("Buscar «leche entera»…") y no describe el campo.
   */
  'aria-label'?: string
  className?: string
  'data-testid'?: string
}

/**
 * El campo de búsqueda de una pantalla.
 *
 * Vive en el bloque derecho de la primera fila de un `PageHeaderBar`, apoyado
 * sobre la misma línea de base que el título.
 */
export const SearchField = ({
  value,
  onChange,
  onSubmit,
  submitLabel = 'Buscar',
  placeholder = 'Buscar…',
  loading = false,
  disabled = false,
  width = 280,
  icon,
  'aria-label': ariaLabel,
  className = '',
  ...props
}: SearchFieldProps): ReactNode => {
  const field = (
    <div
      className="min-w-[180px] flex-1 md:w-[var(--consus-search-width)] md:flex-none"
      style={
        {
          '--consus-search-width': typeof width === 'number' ? `${width}px` : width,
        } as CSSProperties
      }
    >
      <Input
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        value={value}
        onTextChange={onChange}
        disabled={disabled}
        leftIcon={icon ?? <SearchIcon />}
        {...props}
      />
    </div>
  )

  const rowClass = cx('flex flex-wrap items-center gap-sm max-md:w-full', className)

  if (!onSubmit) return <div className={rowClass}>{field}</div>

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} role="search" className={rowClass}>
      {field}
      <Button type="submit" variant="outline" loading={loading} loadingLabel="Buscando" disabled={disabled}>
        {submitLabel}
      </Button>
    </form>
  )
}
