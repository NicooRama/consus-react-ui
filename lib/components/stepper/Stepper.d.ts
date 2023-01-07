import { Step } from './step.interface';
export interface StepperProps {
    steps: Step[];
    activeStep: number;
    onClick: (step: number) => void;
}
export declare const Stepper: ({ steps, activeStep, onClick }: StepperProps) => import("@emotion/react/jsx-runtime").JSX.Element;
