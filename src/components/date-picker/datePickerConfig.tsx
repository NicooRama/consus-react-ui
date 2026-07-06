import { registerLocale, setDefaultLocale, type DatePickerProps } from 'react-datepicker'
import { es } from 'date-fns/locale/es'
import { Portal } from 'react-overlays'
import type { ReactNode } from 'react'

// https://reactdatepicker.com/
export function configDatePicker() {
  registerLocale('es', es)
  setDefaultLocale('es')
}

const CalendarContainer = ({ children }: { children?: ReactNode }) => {
  const el = document.getElementById('calendar-portal')
  return <Portal container={el}><>{children}</></Portal>
}

export const datePickerCustomOptions = {
  dateFormat: 'dd/MM/yyyy HH:mm',
  showTimeSelect: true,
  timeIntervals: 10,
  timeCaption: 'Hora',
  fixedHeight: true,
  timeFormat: 'HH:mm',
  popperContainer: CalendarContainer,
} satisfies Partial<DatePickerProps>
