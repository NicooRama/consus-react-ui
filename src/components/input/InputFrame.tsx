import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../../utils/cx'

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
 * Andamiaje de un campo: label, slots de icono, helper y error.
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
}: InputFrameProps) => {
  const hasError = !!errorText
  const helperContent = errorText ?? helperText

  return (
    <div className={cx('@container/field flex w-full flex-col', className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className={cx(
            'mb-0.5 text-xs',
            hideLabel && 'sr-only',
            disabled ? 'text-fg-disabled' : 'text-fg',
          )}
        >
          {label}
          {required && (
            <>
              <span aria-hidden="true" className="ms-0.5 text-danger-fg">
                *
              </span>
              {/* Un asterisco no se lee. El requisito tiene que estar en texto. */}
              <span className="sr-only"> (obligatorio)</span>
            </>
          )}
        </label>
      )}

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

      {/*
       * El contenedor del mensaje existe SIEMPRE en el DOM, aunque esté vacío.
       * Si se montara recién al aparecer el error, muchos lectores de pantalla
       * no anuncian nada: necesitan que la región viva ya esté presente para
       * detectar el cambio de contenido.
       */}
      <span
        id={helperId}
        role={hasError ? 'alert' : undefined}
        aria-live={hasError ? 'polite' : undefined}
        className={cx(
          'mt-0.5 min-h-[1em] text-xxs',
          hasError ? 'text-danger-fg' : 'text-fg-muted',
          !helperContent && 'sr-only',
        )}
      >
        {helperContent}
      </span>
    </div>
  )
}
