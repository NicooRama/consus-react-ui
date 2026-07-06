import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

import { IconButton } from '../icon-button/IconButton'
import { Text } from '../text/Text'
import notFoundImg from './not-found.jpg'

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  place-items: center;

  p {
    text-align: center;
  }

  img {
    mix-blend-mode: darken;
  }
`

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
