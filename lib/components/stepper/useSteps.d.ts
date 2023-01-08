/// <reference types="react" />
import { Step } from "./step.interface";
export declare const useSteps: (steps: Step[], { initialNumberStep, onBack, onNext, }?: {
    initialNumberStep?: number | undefined;
    onBack?: ((activeStep: number) => void) | undefined;
    onNext?: ((activeStep: number) => void) | undefined;
}) => {
    steps: Step[];
    activeStep: number;
    goNext: () => void;
    goBack: () => void;
    setActiveStep: import("react").Dispatch<import("react").SetStateAction<number>>;
    isFirstStep: boolean;
    isLastStep: boolean;
    stepsCount: number;
};
