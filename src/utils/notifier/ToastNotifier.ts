import { toast } from 'react-toastify'

import type { Notifier } from './notifier.interface'

/**
 * Create a {@link Notifier} backed by react-toastify. `defaultMessage` is used by
 * `showError` when no message is supplied.
 */
export const createToastNotifier = (defaultMessage: string): Notifier => ({
  showError: (message?: string | boolean) => {
    toast.error(typeof message === 'string' && message ? message : defaultMessage)
  },
  showSuccess: (message: string) => {
    toast.success(message)
  },
  showWarning: (message: string) => {
    toast.warn(message)
  },
  showInfo: (message: string) => {
    toast.info(message)
  },
})
