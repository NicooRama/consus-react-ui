import { createContext, useContext, useId, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface RadioGroupContextValue {
  name: string
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null)

export const useRadioGroup = () => useContext(RadioGroupContext)

export interface RadioGroupProps {
  /** Etiqueta del grupo. Se renderiza como `<legend>`. */
  label: string
  /** Oculta el `<legend>` visualmente sin sacarlo del árbol de accesibilidad. */
  hideLabel?: boolean
  /** Compartido por todos los radios. Sin esto las flechas no navegan entre ellos. */
  name?: string
  value?: string
  onChange?: (value: string) => void
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
  errorText?: string
  className?: string
  children: ReactNode
}

/**
 * Agrupa radios en un `<fieldset>` con `<legend>`.
 *
 * ─── Por qué es obligatorio agrupar ──────────────────────────────────────────
 * Es el error más común con radios. Sin `name` compartido y sin fieldset:
 *
 *   · cada radio se anuncia como "opción 1 de 1" en vez de "1 de 4";
 *   · las flechas ↑↓←→ no navegan entre las opciones;
 *   · el lector nunca lee de qué es la pregunta que se está respondiendo.
 *
 * El roving focus con flechas NO hay que implementarlo: el navegador lo aporta
 * solo en cuanto los inputs nativos comparten `name`.
 */
export const RadioGroup = ({
  label,
  hideLabel = false,
  name,
  value,
  onChange,
  orientation = 'vertical',
  disabled,
  errorText,
  className = '',
  children,
}: RadioGroupProps) => {
  const reactId = useId()
  const groupName = name ?? reactId
  const errorId = `${groupName}-error`

  return (
    <fieldset
      className={cx('min-w-0 border-0 p-0', className)}
      aria-invalid={errorText ? true : undefined}
      aria-describedby={errorText ? errorId : undefined}
      aria-orientation={orientation}
      disabled={disabled}
    >
      <legend className={cx('mb-2 text-sm font-semibold text-fg', hideLabel && 'sr-only')}>
        {label}
      </legend>
      <div className={cx('flex gap-3', orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap')}>
        <RadioGroupContext.Provider value={{ name: groupName, value, onChange, disabled }}>
          {children}
        </RadioGroupContext.Provider>
      </div>
      {errorText && (
        <span id={errorId} role="alert" className="mt-1 block text-xxs text-danger-fg">
          {errorText}
        </span>
      )}
    </fieldset>
  )
}
