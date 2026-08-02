import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { cx } from '../../utils/cx'

import { IconButton } from '../icon-button/IconButton'
import { Text } from '../text/Text'
import notFoundImg from './not-found.jpg'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-not-found-container', className)} {...props} />
  },
)

export interface NotFoundProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  message: string
  illustration?: string
  showButton?: boolean
  onClick: () => void
  buttonText?: string
}

export const NotFound = forwardRef<HTMLDivElement, NotFoundProps>(function NotFound(
  {
    message,
    illustration = notFoundImg,
    buttonText = 'Volver atras',
    showButton = true,
    onClick,
    ...props
  },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      <img src={illustration} alt="No encontrado" />
      <Text size="xlg">{message}</Text>
      {showButton && (
        <IconButton onClick={onClick} icon={faArrowLeft}>
          {buttonText}
        </IconButton>
      )}
    </Container>
  )
})
