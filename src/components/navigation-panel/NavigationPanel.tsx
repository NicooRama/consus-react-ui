import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { NavigationButtonsContainer } from './NavigationButtonsContainer'
import { Button } from '../button/Button'
import { Text } from '../text/Text'
import { LoaderWrapper } from '../loader-wrapper/LoaderWrapper'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-navigation-panel-container', className)} {...props} />
  },
)

const PrevButton = forwardRef<
  ComponentRef<typeof Button>,
  ComponentProps<typeof Button>
>(function PrevButton({ className = '', ...props }, ref) {
  return <Button ref={ref} className={cx('consus-navigation-panel-prev-button', className)} variant='secondary' {...props} />
})

const StepsText = forwardRef<
  ComponentRef<typeof Text>,
  ComponentProps<typeof Text>
>(function StepsText({ className = '', ...props }, ref) {
  return <Text ref={ref} className={cx('consus-navigation-panel-steps-text', className)} {...props} />
})

const NextButton = forwardRef<
  ComponentRef<typeof Button>,
  ComponentProps<typeof Button>
>(function NextButton({ className = '', ...props }, ref) {
  // El botón (inline-flex, `w-auto`) no llena el `StyledLoaderWrapper` que lo
  // envuelve, así que en mobile no se estira como el PrevButton —que sí es item
  // directo del grid—. `max-[48rem]:w-full` es una utility y le gana al `w-auto`
  // del Button, que en `@layer utilities` pisa el `width:100%` del CSS.
  return <Button ref={ref} className={cx('consus-navigation-panel-next-button', 'max-[48rem]:w-full', className)} {...props} />
})

const StyledLoaderWrapper = forwardRef<
  ComponentRef<typeof LoaderWrapper>,
  ComponentProps<typeof LoaderWrapper>
>(function StyledLoaderWrapper({ className = '', ...props }, ref) {
  return <LoaderWrapper ref={ref} className={cx('consus-navigation-panel-styled-loader-wrapper', className)} {...props} />
})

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
