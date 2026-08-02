import { forwardRef, type ComponentPropsWithoutRef, type FocusEvent } from 'react'

import type { Spacing } from '../../utils/types'
import { cx } from '../../utils/cx'

export type FieldSize = 'sm' | 'md' | 'lg'

export interface BaseInputProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange'> {
  /**
   * Tamaño del control. El tipo sigue siendo `Spacing` por compatibilidad, pero
   * en v4 solo `sm`/`md`/`lg` resolvían: los otros 7 valores caían al fallback
   * sin avisar. Ahora se normalizan explícitamente a `md`.
   */
  size?: Spacing
  tag?: 'input' | 'textarea'
  /**
   * Selecciona el contenido al enfocar.
   *
   * En v4 el default era `true`, lo que es hostil al editar un valor existente:
   * la primera tecla que se aprieta borra todo lo que había.
   */
  selectOnFocus?: boolean
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  onTextChange?: (value: string) => void
}

const SIZES: Record<FieldSize, string> = {
  sm: 'consus-field-sm',
  md: 'consus-field-md',
  lg: 'consus-field-lg',
}

const normalizeSize = (size: Spacing): FieldSize =>
  size === 'sm' || size === 'md' || size === 'lg' ? size : 'md'

/**
 * Chrome base de un control de formulario.
 *
 * La altura sale del MISMO token que usa `Button` (`--consus-control-h-*`), así
 * que un input y un botón del mismo tamaño coinciden por construcción. En v4
 * coincidían solo porque `theme.input.sizes` y `theme.button.sizes` compartían
 * el `paddingY` por convención: un consumidor que redefiniera uno de los dos
 * rompía la alineación en silencio.
 */
export const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>(function BaseInput(
  {
    className = '',
    onFocus,
    onChange,
    onTextChange,
    selectOnFocus = false,
    size = 'md',
    tag = 'input',
    ...props
  },
  ref,
) {
  // `rows` solo existe en textarea; el cast mantiene una sola rama de render sin
  // duplicar toda la lista de clases.
  const Component = tag as unknown as React.ElementType

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    if (selectOnFocus) e.target.select()
    onFocus?.(e)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onTextChange) {
      onTextChange(e.target.value)
      return
    }
    onChange?.(e)
  }

  return (
    <Component
      ref={ref}
      onFocus={handleFocus}
      onChange={handleChange}
      rows={tag === 'textarea' ? 5 : undefined}
      className={cx(
        // El chrome vive en `styles/field.css` como una sola clase, compartida
        // con el trigger de `Select` y el input de `Typeahead` — cuyo markup lo
        // renderiza una librería de terceros y no puede llevar utilities.
        'consus-field',
        SIZES[normalizeSize(size)],
        tag === 'textarea' && 'resize-y',
        className,
      )}
      {...props}
    />
  )
})
