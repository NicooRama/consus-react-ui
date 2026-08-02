import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

import { Step as StepComponent, type StepAlignment, type StepStatus } from './Step'
import type { Step } from './step.interface'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-stepper-container', className)} {...props} />
  },
)

export interface StepperProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  steps: Step[]
  activeStep: number
  onClick: (step: number) => void
}

const calculateAlignment = (index: number, totalSteps: number): StepAlignment => {
  if (index === 0) return 'start'
  if (index === totalSteps - 1) return 'end'
  return 'center'
}

const calculateStatus = (index: number, activeStep: number): StepStatus => {
  if (index < activeStep - 1) {
    return 'completed'
  }
  if (index === activeStep - 1) {
    return 'actual'
  }
  return 'uncompleted'
}

export const Stepper = forwardRef<HTMLDivElement, StepperProps>(function Stepper(
  { steps, activeStep, onClick, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      {steps.map((step, index) => {
        const status = calculateStatus(index, activeStep)
        return (
          <StepComponent
            title={step.title}
            alignment={calculateAlignment(index, steps.length)}
            key={step.id}
            status={status}
            number={index + 1}
            onClick={status === 'completed' ? () => onClick(index + 1) : undefined}
          />
        )
      })}
    </Container>
  )
})
