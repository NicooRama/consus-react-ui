export interface ToggleButtonProps {
    enabled: boolean;
    enabledIcon: any;
    disabledIcon: any;
    onClick: () => void;
    className?: string;
    children?: any;
    [props: string]: any;
}
export declare const ToggleButton: ({ enabled, enabledIcon, disabledIcon, onClick, className, children, ...props }: ToggleButtonProps) => import("@emotion/react/jsx-runtime").JSX.Element;
