import { GlobalStyles } from './globals.styles'
import { DatePickerGlobalStyles } from '../components/date-picker/DatePickerGlobalStyles'
import { TypeaheadGlobalStyles } from '../components/input/typeahead/typeahead.styles'
import { ToastGlobalStyles } from '../components/toast/ToastGlobalStyles'
import { ModalGlobalStyles } from '../components/modal/modal.styles'

/**
 * Aggregated global styles for a Consus app. Mount once, inside a `ThemeProvider`.
 *
 * Composes the base body styles plus the global-style fragments required by the
 * third-party-backed components (date-picker, typeahead, toast, modal).
 */
export const ConsusGlobalStyles = () => (
  <>
    <GlobalStyles />
    <ModalGlobalStyles />
    <DatePickerGlobalStyles />
    <TypeaheadGlobalStyles />
    <ToastGlobalStyles />
  </>
)
