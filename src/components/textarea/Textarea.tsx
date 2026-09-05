import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Field } from '../field/Field'

export interface TextareaProps
  extends Omit<ComponentPropsWithoutRef<'textarea'>, 'onChange' | 'rows'> {
  label?: string
  hideLabel?: boolean
  helperText?: ReactNode
  errorText?: ReactNode
  rows?: number
  /**
   * Tope de caracteres.
   *
   * Además de recortar, enciende el contador. Se usa `maxLength` nativo Y el
   * corte en el handler: el atributo solo no frena un pegado en algunos
   * navegadores móviles.
   */
  maxLength?: number
  /** Texto del contador. Por defecto `"12/140"`. */
  formatCount?: (length: number, max: number) => string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
}

const defaultFormat = (length: number, max: number) => `${length}/${max}`

/**
 * Campo de texto multilínea.
 *
 * ─── El contador va arriba, al lado del label ────────────────────────────────
 * No abajo. Abajo pelea por el mismo renglón con el mensaje de error, y cuando
 * el campo falla justamente por pasarse de largo, los dos textos que importan
 * quedan uno encima del otro.
 *
 * ─── Por qué `resize-y` y no `resize-none` ───────────────────────────────────
 * Achicar la ventana de escritura es una decisión de quien escribe, no del
 * diseño. Se bloquea el eje horizontal porque estirarlo rompe la grilla del
 * formulario; el vertical no molesta a nadie.
 *
 * ─── El contador no es la única señal ────────────────────────────────────────
 * Al llegar al tope se pone en rojo, pero el `maxLength` nativo ya impide
 * seguir: el color confirma algo que el usuario acaba de percibir al no poder
 * escribir, en vez de ser el único aviso.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    label,
    hideLabel,
    helperText,
    errorText,
    rows = 3,
    maxLength,
    formatCount = defaultFormat,
    value,
    defaultValue,
    onChange,
    required,
    disabled,
    id,
    className = '',
    ...props
  },
  ref,
) {
  // Soporta controlado y no controlado: el contador necesita el largo actual en
  // los dos casos, así que se guarda una copia solo cuando no hay `value`.
  const [internal, setInternal] = useState(defaultValue ?? '')
  const current = value ?? internal
  const atLimit = maxLength !== undefined && current.length >= maxLength

  return (
    <Field
      label={label}
      hideLabel={hideLabel}
      helperText={helperText}
      errorText={errorText}
      required={required}
      disabled={disabled}
      id={id}
      className={className}
      aside={
        maxLength !== undefined && (
          <span
            className={cx(
              'text-xxs tabular-nums',
              atLimit ? 'font-semibold text-danger-fg' : 'text-fg-subtle',
            )}
          >
            {formatCount(current.length, maxLength)}
          </span>
        )
      }
    >
      {(field) => (
        <textarea
          {...field}
          ref={ref}
          rows={rows}
          maxLength={maxLength}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          onChange={(event) => {
            const next =
              maxLength === undefined ? event.target.value : event.target.value.slice(0, maxLength)
            if (value === undefined) setInternal(next)
            onChange?.(next)
          }}
          className={cx('consus-field consus-field-md h-auto resize-y py-2.5 leading-normal')}
          {...props}
        />
      )}
    </Field>
  )
})
