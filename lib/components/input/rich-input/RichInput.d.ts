import 'draft-js/dist/Draft.css';
export interface RichInputProps {
    onChange: (html: string) => void;
    initialValue?: string;
    containerClassName?: string;
    [props: string]: any;
}
export declare const RichInput: ({ onChange, containerClassName, initialValue, ...props }: RichInputProps) => import("@emotion/react/jsx-runtime").JSX.Element;
