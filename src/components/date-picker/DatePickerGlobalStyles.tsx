import { createGlobalStyle } from 'styled-components'
import pickerStyles from 'react-datepicker/dist/react-datepicker.css?inline'

// The vendored react-datepicker CSS carries no theme tokens; keeping it in its own
// createGlobalStyle avoids a styled-components v6 inference quirk where mixing a raw
// string interpolation with themed interpolations marks `theme` as a required prop.
const DatePickerBaseStyles = createGlobalStyle`
  ${pickerStyles}
`

const DatePickerThemeStyles = createGlobalStyle`
  .react-datepicker-popper {
    z-index: 20;
  }

  .react-datepicker {
    display: inline-flex;
    border-color: ${({ theme }) => theme.colors.border};
  }

  .react-datepicker-wrapper {
    width: 100%;
  }

  .react-datepicker-wrapper > div > input {
    max-width: -moz-available;
    max-width: -webkit-fill-available;
    width: 100%;
    padding: ${({ theme }) => theme.spacing.sm}px;
    border: ${({ theme }) => theme.border};
    border-color: ${({ theme }) => theme.colors.inputs.border};
    border-radius: ${({ theme }) => theme.inputs.borderRadius}px;
    line-height: 0;
  }

  .react-datepicker__header {
    border-color: ${({ theme }) => theme.colors.border};
    background-color: ${({ theme }) => theme.colors.inputs.disabled};
  }

  .react-datepicker__month-container .react-datepicker__header {
    border-color: ${({ theme }) => theme.colors.border};
  }

  .react-datepicker__current-month {
    text-transform: capitalize;
  }

  .react-datepicker__day-name {
    text-transform: capitalize;
  }

  .react-datepicker__day--selected,
  .react-datepicker__day--keyboard-selected {
    background-color: ${({ theme }) => theme.colors.primary.normal};
    color: ${({ theme }) => theme.colors.calendarText};
    transition-duration: ${({ theme }) => theme.transitionDuration};

    &:hover {
      background-color: ${({ theme }) => theme.colors.primary.darken};
    }
  }

  .react-datepicker__time-container {
    border-color: ${({ theme }) => theme.colors.border};

    .react-datepicker__time {
      .react-datepicker__header.react-datepicker__header--time {
        border-color: ${({ theme }) => theme.colors.border};
      }

      .react-datepicker__time-box {
        ul.react-datepicker__time-list {
          li.react-datepicker__time-list-item {
            height: auto;

            &.react-datepicker__time-list-item--selected {
              background-color: ${({ theme }) => theme.colors.primary.normal};
              color: ${({ theme }) => theme.colors.calendarText};
              transition-duration: 0.2s;

              &:hover {
                background-color: ${({ theme }) => theme.colors.primary.darken};
              }
            }
          }
        }
      }
    }
  }

  .react-datepicker__day--in-selecting-range {
    background-color: ${({ theme }) => theme.colors.primary.dark};
    opacity: 0.5;
    color: ${({ theme }) => theme.colors.calendarText};

    &:not(.react-datepicker__day--in-range) {
      background-color: ${({ theme }) => theme.colors.primary.darken};
    }
  }

  .react-datepicker__day--in-range:not(.react-datepicker__day--selected) {
    background-color: ${({ theme }) => theme.colors.primary.dark};
    opacity: 0.5;
    color: ${({ theme }) => theme.colors.calendarText};
  }
`

export const DatePickerGlobalStyles = () => (
  <>
    <DatePickerBaseStyles />
    <DatePickerThemeStyles />
  </>
)
