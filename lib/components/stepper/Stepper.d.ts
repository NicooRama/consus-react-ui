import { Step } from './step.interface';
export interface StepperProps {
    steps: Step[];
    activeStep: number;
    onClick: (step: number) => void;
    [props: string]: any;
}
export declare const Stepper: ({ steps, activeStep, onClick, ...props }: StepperProps) => import("@emotion/react/jsx-runtime").JSX.Element;
