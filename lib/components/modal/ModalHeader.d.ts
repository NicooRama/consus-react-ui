export interface ModalHeaderProps {
    onClose: () => void;
    children: any;
    [props: string]: any;
}
export declare const ModalHeader: ({ onClose, children, ...props }: ModalHeaderProps) => import("@emotion/react/jsx-runtime").JSX.Element;
