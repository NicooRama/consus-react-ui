import DatePickerLib, { type DatePickerProps as ReactDatePickerProps } from 'react-datepicker'
import { configDatePicker, datePickerCustomOptions } from './datePickerConfig'

configDatePicker()

export interface DatePickerProps
  extends Omit<
    ReactDatePickerProps,
    'onChange' | 'selectsRange' | 'selectsMultiple' | 'formatMultipleDates'
  > {
  onChange: (date: Date) => void
}

export function DatePicker({ onChange, inline = true, ...props }: DatePickerProps) {
  return (
    <DatePickerLib
      {...datePickerCustomOptions}
      inline={inline}
      {...props}
      selectsRange={false}
      selectsMultiple={false}
      onChange={(date: Date | null) => {
        if (date) onChange(date)
      }}
    />
  )
}
