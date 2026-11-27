import DatePickerLib, { type DatePickerProps as ReactDatePickerProps } from 'react-datepicker'
import { configDatePicker, datePickerCustomOptions } from './datePickerConfig'
import type { FieldSize } from '../input/BaseInput'
import { cx } from '../../utils/cx'

configDatePicker()

const SIZES: Record<FieldSize, string> = {
  sm: 'consus-field-sm',
  md: 'consus-field-md',
  lg: 'consus-field-lg',
}

export interface DatePickerProps
  extends Omit<
    ReactDatePickerProps,
    'onChange' | 'selectsRange' | 'selectsMultiple' | 'formatMultipleDates'
  > {
  onChange: (date: Date) => void
  /** Tamaño del campo (no inline): el mismo que `Input`, para que alineen en una fila. */
  size?: FieldSize
}

/**
 * Selector de fecha. Inline muestra el calendario; si no, un campo de texto que
 * lo abre.
 *
 * El campo lleva `consus-field` como `Input`, `Select` y `Typeahead`. Antes
 * tenía estilos propios en `vendor/datepicker.css` (otro padding y
 * `line-height: 0`): al lado de un `Input` quedaba más bajo.
 */
export function DatePicker({ onChange, inline = true, size = 'md', className, ...props }: DatePickerProps) {
  return (
    <DatePickerLib
      {...datePickerCustomOptions}
      inline={inline}
      {...props}
      className={cx('consus-field', SIZES[size], className)}
      selectsRange={false}
      selectsMultiple={false}
      onChange={(date: Date | null) => {
        if (date) onChange(date)
      }}
    />
  )
}
