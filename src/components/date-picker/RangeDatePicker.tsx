import { forwardRef } from 'react'
import styled from 'styled-components'

import { DatePicker, type DatePickerProps } from './DatePicker'
import { mobileMediaQuery } from '../../styles/common'

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: ${({ theme }) => theme.spacing.md}px;
  width: fit-content;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
  }
`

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
