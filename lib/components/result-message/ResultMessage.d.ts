interface ResultMessageProps {
    message: string;
    title: string;
    error?: boolean;
    errorMessage?: string;
    buttonText?: string;
    onButtonClick?: () => void;
    className?: string;
}
export declare const ResultMessage: ({ message, title, error, errorMessage, buttonText, onButtonClick, className }: ResultMessageProps) => import("@emotion/react/jsx-runtime").JSX.Element;
export {};
