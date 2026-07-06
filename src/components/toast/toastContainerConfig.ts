import 'react-toastify/dist/ReactToastify.css'
import { Zoom, type ToastContainerProps } from 'react-toastify'

/**
 * Default `<ToastContainer />` configuration for Consus apps. Spread it onto the
 * container: `<ToastContainer {...toastContainerConfig} />`.
 *
 * Ported from `@consus/react-ui` (react-toastify v5) to react-toastify v11. The
 * legacy `pauseOnVisibilityChange` and `bodyClassName` options were removed in v11
 * and are therefore dropped here.
 */
export const toastContainerConfig: Partial<ToastContainerProps> = {
  toastClassName: 'Toast-class',
  transition: Zoom,
  position: 'top-right',
  autoClose: 4000,
  hideProgressBar: true,
  newestOnTop: true,
  closeOnClick: true,
  rtl: false,
  draggable: true,
  pauseOnHover: true,
}
