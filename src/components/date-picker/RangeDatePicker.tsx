import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import { cx } from '../../utils/cx'

import { DatePicker, type DatePickerProps } from './DatePicker'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-range-date-picker-container', className)} {...props} />
  },
)

export interface RangeDatePickerProps
  extends Omit<
    DatePickerProps,
    'onChange' | 'selected' | 'startDate' | 'endDate' | 'selectsStart' | 'selectsEnd' | 'inline'
  > {
  startDate: Date
  endDate: Date
  onStartChange: (date: Date) => void
  onEndChange: (date: Date) => void
  className?: string
}

export const RangeDatePicker = forwardRef<HTMLDivElement, RangeDatePickerProps>(
  function RangeDatePicker({ startDate, onStartChange, endDate, onEndChange, className = '', ...props }, ref) {
    return (
      <Container className={className} ref={ref}>
        <DatePicker
          showTimeSelect={false}
          inline
          selectsStart
          {...props}
          selected={startDate}
          startDate={startDate}
          endDate={endDate}
          onChange={onStartChange}
        />
        <DatePicker
          showTimeSelect={false}
          inline
          selectsEnd
          {...props}
          selected={endDate}
          startDate={startDate}
          endDate={endDate}
          onChange={onEndChange}
        />
      </Container>
    )
  },
)
