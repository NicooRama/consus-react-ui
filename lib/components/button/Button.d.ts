import { ReactElement } from 'react';
import { ThemeColorIndex } from "../../styles/theme.interface";
export interface ButtonProps {
    onClick: (e?: any) => void;
    children: ReactElement | string | boolean | ReactElement[];
    active?: boolean;
    className?: string;
    color?: ThemeColorIndex;
    disabled?: boolean;
    variant?: 'primary' | 'secondary' | 'tertiary';
    [props: string]: any;
}
export declare const Button: ({ onClick, children, active, className, color, disabled, variant, ...props }: ButtonProps) => import("@emotion/react/jsx-runtime").JSX.Element;
