export declare const StyledNotFound: import("@emotion/styled").StyledComponent<import("../not-found/NotFound").NotFoundProps & {
    theme?: import("@emotion/react").Theme | undefined;
}, {}, {}>;
export interface ErrorPageProps {
    onClick: () => void;
    message?: string;
    buttonText?: string;
}
export declare const ErrorPage: ({ onClick, message, buttonText, }: ErrorPageProps) => import("@emotion/react/jsx-runtime").JSX.Element;
