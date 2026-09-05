import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Field } from '../field/Field'

export interface InputFrameProps {
  label?: string
  /** Oculta el label visualmente sin sacarlo del árbol de accesibilidad. */
  hideLabel?: boolean
  helperText?: string
  errorText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  required?: boolean
  disabled?: boolean
  htmlFor?: string
  helperId?: string
  className?: string
  children: ReactNode
}

/**
 * Contenedor del icono derecho. Parte de la API pública.
 *
 * Acepta `className`, así que quien lo extendía con `styled(...)` puede pasarle
 * clases directamente.
 */
export const InputRightIconContainer = ({
  className = '',
  ...props
}: ComponentPropsWithoutRef<'div'>) => (
  <div
    className={cx(
      'absolute end-[var(--consus-field-icon-inset)] top-1/2 z-1',
      'flex -translate-y-1/2 items-center justify-center',
      className,
    )}
    {...props}
  />
)

/**
 * Andamiaje de un `Input`: los slots de icono, sobre `Field`.
 *
 * ─── Por qué ya no tiene label ni mensaje propios ────────────────────────────
 * Los tenía duplicados con `Field`. Dos copias de la misma región `aria-live`
 * son dos lugares donde arreglar el mismo bug, y el de esta región es sutil: si
 * el nodo del mensaje se monta junto con el error, varios lectores no lo
 * anuncian. Ahora esa lógica vive en un solo lado.
 *
 * ─── Container query ─────────────────────────────────────────────────────────
 * El layout responde al ANCHO DEL CONTENEDOR, no al del viewport. Un `Input`
 * dentro de un sidebar de 300px en un monitor de 2560px se apila correctamente,
 * cosa que `mobileMediaQuery` no puede resolver.
 */
export const InputFrame = ({
  label,
  hideLabel = false,
  helperText,
  errorText,
  leftIcon,
  rightIcon,
  required = false,
  disabled,
  htmlFor,
  helperId,
  className = '',
  children,
}: InputFrameProps) => (
  <Field
    label={label}
    hideLabel={hideLabel}
    helperText={helperText}
    errorText={errorText}
    required={required}
    disabled={disabled}
    id={htmlFor}
    messageId={helperId}
    className={className}
  >
    {() => (
      <div
        className={cx(
          'relative',
          // El padding del icono se calcula desde los tokens. v4 usaba
          // `padding-left: 40px` fijo, que se descuadraba al cambiar el tamaño
          // del icono o del campo.
          leftIcon &&
            '[&_input]:ps-[calc(var(--consus-field-icon-inset)*2+var(--consus-field-icon-size))]',
          rightIcon &&
            '[&_input]:pe-[calc(var(--consus-field-icon-inset)*2+var(--consus-field-icon-size))]',
        )}
      >
        {leftIcon && (
          <div className="absolute start-[var(--consus-field-icon-inset)] top-1/2 z-1 flex -translate-y-1/2 items-center justify-center text-fg-subtle">
            {leftIcon}
          </div>
        )}
        {children}
        {rightIcon && <InputRightIconContainer>{rightIcon}</InputRightIconContainer>}
      </div>
    )}
  </Field>
)
