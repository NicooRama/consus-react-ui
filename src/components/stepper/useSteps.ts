import { useState, type Dispatch, type SetStateAction } from 'react'

import type { Step } from './step.interface'

export interface UseStepsOptions {
  initialNumberStep?: number
  onBack?: (activeStep: number) => void
  onNext?: (activeStep: number) => void
}

export interface UseStepsResult {
  steps: Step[]
  setSteps: Dispatch<SetStateAction<Step[]>>
  activeStep: number
  goNext: () => void
  goBack: () => void
  setActiveStep: Dispatch<SetStateAction<number>>
  isFirstStep: boolean
  isLastStep: boolean
  stepsCount: number
}

export const useSteps = (
  initialSteps: Step[],
  { initialNumberStep = 1, onBack, onNext }: UseStepsOptions = {},
): UseStepsResult => {
  const [steps, setSteps] = useState<Step[]>(initialSteps)
  const [activeStep, setActiveStep] = useState(initialNumberStep)

  const goNext = () => {
    onNext?.(activeStep)
    setActiveStep(activeStep + 1)
  }

  const goBack = () => {
    onBack?.(activeStep)
    setActiveStep(activeStep - 1)
  }

  const isFirstStep = activeStep > 1
  const isLastStep = activeStep === steps.length
  const stepsCount = steps.length

  return {
    steps,
    setSteps,
    activeStep,
    goNext,
    goBack,
    setActiveStep,
    isFirstStep,
    isLastStep,
    stepsCount,
  }
}
