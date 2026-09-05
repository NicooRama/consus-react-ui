import { useId, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

/** Lo que `Field` le cablea al control que envuelve. */
export interface FieldControlProps {
  id: string
  /**
   * Apunta al mensaje de ayuda o de error, que son el MISMO nodo.
   *
   * Siempre presente, aunque no haya texto: si el `aria-describedby` apareciera
   * recién con el error, el lector tendría que volver a leer el control para
   * enterarse de que ahora tiene descripción.
   */
  'aria-describedby': string
  'aria-invalid': boolean | undefined
  required: boolean | undefined
  disabled: boolean | undefined
}

export interface FieldProps {
  label?: string
  /** Oculta el label visualmente sin sacarlo del árbol de accesibilidad. */
  hideLabel?: boolean
  /** Una línea. El error la REEMPLAZA en vez de sumarse. */
  helperText?: ReactNode
  errorText?: ReactNode
  required?: boolean
  disabled?: boolean
  /** A la derecha del label: un contador, un "opcional", un enlace de ayuda. */
  aside?: ReactNode
  /** Fuerza el `id` del control. Por defecto se genera uno. */
  id?: string
  /**
   * Fuerza el `id` del nodo de ayuda/error.
   *
   * Existe para que `InputFrame` conserve el sufijo `-helper` que `Input` ya
   * referencia: cambiarlo rompería el `aria-describedby` de cualquiera que lo
   * arme a mano.
   */
  messageId?: string
  className?: string
  /** El control. Recibe el ARIA ya cableado. */
  children: (props: FieldControlProps) => ReactNode
}

/**
 * Andamiaje de un campo: label, ayuda, error y el ARIA que los une.
 *
 * ─── Por qué el error reemplaza a la ayuda ───────────────────────────────────
 * Ocupan el mismo nodo. Si el error se sumara debajo, el formulario entero
 * saltaría hacia abajo al validar — justo cuando el usuario está mirando el
 * campo que falló. Además, la ayuda casi siempre repite lo que el error acaba
 * de decir mejor.
 *
 * ─── Por qué el nodo del mensaje existe siempre ──────────────────────────────
 * Aunque esté vacío. Varios lectores no anuncian una región `aria-live` que se
 * monta junto con su contenido: necesitan que ya estuviera presente para
 * detectar el cambio. Montarla recién con el error es la razón por la que "el
 * error no se lee" en tantos formularios.
 *
 * ─── Por qué `children` es una función ───────────────────────────────────────
 * El control puede ser cualquier cosa — un `<input>`, un `Select`, tres botones.
 * Con un `children` normal habría que adivinar a cuál clonarle el `id` y el
 * `aria-describedby`; con la función, el que sabe es quien lo escribe.
 */
export const Field = ({
  label,
  hideLabel = false,
  helperText,
  errorText,
  required,
  disabled,
  aside,
  id,
  messageId,
  className = '',
  children,
}: FieldProps) => {
  const generated = useId()
  const controlId = id ?? generated
  const helpId = messageId ?? `${controlId}-message`

  const hasError = errorText !== undefined && errorText !== '' && errorText !== false
  const message = hasError ? errorText : helperText

  return (
    <div className={cx('@container/field flex w-full flex-col', className)}>
      {label !== undefined && (
        <span className={cx('mb-0.5 flex items-baseline justify-between gap-sm', hideLabel && 'sr-only')}>
          <label
            htmlFor={controlId}
            className={cx('text-xs font-semibold', disabled === true ? 'text-fg-disabled' : 'text-fg')}
          >
            {label}
            {required === true && (
              <>
                <span aria-hidden="true" className="ms-0.5 text-danger-fg">
                  *
                </span>
                {/* Un asterisco no se lee. El requisito tiene que estar en texto. */}
                <span className="sr-only"> (obligatorio)</span>
              </>
            )}
          </label>
          {aside}
        </span>
      )}

      {children({
        id: controlId,
        'aria-describedby': helpId,
        'aria-invalid': hasError ? true : undefined,
        required,
        disabled,
      })}

      <span
        id={helpId}
        role={hasError ? 'alert' : undefined}
        aria-live={hasError ? 'polite' : undefined}
        className={cx(
          'mt-0.5 min-h-[1em] text-xxs',
          hasError ? 'font-semibold text-danger-fg' : 'text-fg-muted',
          message === undefined && 'sr-only',
        )}
      >
        {message}
      </span>
    </div>
  )
}
