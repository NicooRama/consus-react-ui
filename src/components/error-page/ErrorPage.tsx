import { forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { NotFound } from '../not-found/NotFound'
import errorImg from './error.jpg'

export const StyledNotFound = forwardRef<
  ComponentRef<typeof NotFound>,
  ComponentProps<typeof NotFound>
>(function StyledNotFound({ className = '', ...props }, ref) {
  return <NotFound ref={ref} className={cx('consus-error-page-styled-not-found', className)} {...props} />
})

export interface ErrorPageProps {
  onClick: () => void
  message?: string
  buttonText?: string
}

export const ErrorPage = ({
  onClick,
  message = 'Ha ocurrido un error inesperado',
  buttonText = 'Volver a la página principal',
  ...props
}: ErrorPageProps) => {
  return (
    <StyledNotFound
      message={message}
      illustration={errorImg}
      buttonText={buttonText}
      onClick={onClick}
      {...props}
    />
  )
}
