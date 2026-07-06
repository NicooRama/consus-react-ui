import { createGlobalStyle, css } from 'styled-components'

const commonColors = css`
  color: white;
  svg {
    path {
      fill: white;
    }
  }
`

/**
 * Global styles for react-toastify toasts, themed with the Consus theme. Composed
 * into `ConsusGlobalStyles` by the orchestrator. Targets the class names set in
 * `toastContainerConfig` (`Toast-class`).
 */
export const ToastGlobalStyles = createGlobalStyle`
  .Toast-class {
    border-radius: ${({ theme }) => theme.borderRadius}px;
    box-shadow: 0 0 12px #000;

    &.Toastify__toast--error {
      background-color: ${({ theme }) => theme.colors.error.normal};
      ${commonColors};
    }

    &.Toastify__toast--success {
      background-color: ${({ theme }) => theme.colors.success.dark};
      ${commonColors};
    }

    &.Toastify__toast--info {
      background-color: ${({ theme }) => theme.colors.info.dark};
      ${commonColors};
    }

    &.Toastify__toast--warning {
      background-color: ${({ theme }) => theme.colors.warn.dark};
      ${commonColors};
    }

    button {
      opacity: 1;
    }
  }

  .Toast-body-class {
    align-items: center;
    font-size: 15px;
    line-height: normal;
    letter-spacing: normal;
  }
`
