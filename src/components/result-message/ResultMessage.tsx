import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { faCheckCircle, faTimesCircle } from '@fortawesome/free-regular-svg-icons'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { Card } from '../card/Card'
import { Icon } from '../icon/Icon'
import { Text } from '../text/Text'
import { Button } from '../button/Button'

// The legacy component was built on top of `FormFrame`, which is not part of this
// migration pass; its layout (centred card with a floating circular icon) is
// inlined here to keep the same visuals without depending on an unported component.
const FrameContainer = styled.div`
  position: relative;
  padding-top: 40px;
`

const FrameCard = styled(Card)`
  &.form-frame-card {
    width: auto;
    max-width: 425px;
    display: block;
    margin: 0 auto;
    padding-top: calc(30px + ${({ theme }) => theme.spacing.md}px);
  }
`

const CircleIconContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$color',
})<{ $color: ThemeColorIndex }>`
  display: flex;
  z-index: 1;
  justify-content: center;
  border: ${({ theme }) => theme.border};
  border-radius: 80px;
  position: absolute;
  top: 0;
  left: calc(50% - 40px);
  background-color: white;
  height: 80px;
  width: 80px;
  min-width: 80px;

  svg {
    align-self: center;

    path {
      fill: ${({ theme, $color }) => resolveColor(theme, $color)};
    }
  }
`

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;
  text-align: center;

  .title,
  .message,
  .button-container {
    text-align: center;

    button {
      margin: 0 auto;
    }
  }
`

export interface ResultMessageProps extends ComponentPropsWithoutRef<'div'> {
  message: string
  title: string
  error?: boolean
  errorMessage?: string
  buttonText?: string
  onButtonClick?: () => void
}

export const ResultMessage = forwardRef<HTMLDivElement, ResultMessageProps>(function ResultMessage(
  {
    message,
    title,
    error = false,
    errorMessage = '¡Algo salio mal!',
    buttonText = '',
    onButtonClick,
    className = '',
    ...props
  },
  ref,
) {
  const resolvedTitle = error ? errorMessage : title
  const color: ThemeColorIndex = error ? 'error.normal' : 'success.dark'
  const icon = fontAwesomeToIcon(error ? faTimesCircle : faCheckCircle)

  return (
    <FrameContainer ref={ref} className={className} {...props}>
      <CircleIconContainer className="circle-icon" $color={color}>
        <Icon data-testid="icon" icon={icon} height={40} width={40} />
      </CircleIconContainer>
      <FrameCard className="form-frame-card">
        <Content>
          <Text size="lg" weight="semiBold" className="title">
            {resolvedTitle}
          </Text>
          <Text className="message" size="sm">
            {message}
          </Text>
          {onButtonClick ? (
            <div className="button-container">
              <Button onClick={onButtonClick}>{buttonText}</Button>
            </div>
          ) : null}
        </Content>
      </FrameCard>
    </FrameContainer>
  )
})
