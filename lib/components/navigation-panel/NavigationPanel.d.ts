export interface NavigationPanelProps {
    showPrev?: boolean;
    prevText?: string;
    nextText?: string;
    actualStep: number;
    totalSteps: number;
    isSubmitting: boolean;
    onBack?: () => void;
    onNext?: () => void;
}
export declare const NavigationPanel: ({ showPrev, prevText, nextText, actualStep, totalSteps, isSubmitting, onBack, onNext, }: NavigationPanelProps) => import("@emotion/react/jsx-runtime").JSX.Element;
