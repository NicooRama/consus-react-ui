import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

import { NavigationButtonsContainer } from './NavigationButtonsContainer'
import { Button } from '../button/Button'
import { Text } from '../text/Text'
import { LoaderWrapper } from '../loader-wrapper/LoaderWrapper'
import { mobileMediaQuery } from '../../styles/common'

const Container = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg}px;
`

const PrevButton = styled(Button)`
  width: fit-content;

  ${mobileMediaQuery} {
    width: 100%;
  }
`

const StepsText = styled(Text)`
  width: 100%;
  text-align: center;
`

const NextButton = styled(Button)`
  width: fit-content;
  justify-self: end;

  ${mobileMediaQuery} {
    width: 100%;
  }
`

const StyledLoaderWrapper = styled(LoaderWrapper)`
  width: fit-content;
  margin-left: auto;

  ${mobileMediaQuery} {
    width: 100%;
  }
`

export interface NavigationPanelProps extends ComponentPropsWithoutRef<'div'> {
  showPrev?: boolean
  prevText?: string
  nextText?: string
  actualStep: number
  totalSteps: number
  isSubmitting: boolean
  onBack?: () => void
  onNext?: () => void
}

export const NavigationPanel = forwardRef<HTMLDivElement, NavigationPanelProps>(
  function NavigationPanel(
    {
      showPrev = true,
      prevText = 'Anterior',
      nextText = 'Siguiente',
      actualStep,
      totalSteps,
      isSubmitting,
      onBack = () => {},
      onNext,
      ...props
    },
    ref,
  ) {
    return (
      <Container ref={ref} {...props}>
        <NavigationButtonsContainer>
          <PrevButton onClick={onBack} disabled={!showPrev}>
            {prevText}
          </PrevButton>
          <StepsText size="xs">
            Paso {actualStep} de {totalSteps}
          </StepsText>
          <StyledLoaderWrapper loading={isSubmitting} size={32}>
            <NextButton onClick={onNext} type="submit">
              {nextText}
            </NextButton>
          </StyledLoaderWrapper>
        </NavigationButtonsContainer>
      </Container>
    )
  },
)
