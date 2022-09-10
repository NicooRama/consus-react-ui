import { ThemeColorIndex } from "../../styles/theme.interface";
export interface IconButtonProps {
    onClick: (e?: any) => void;
    icon: any;
    color?: ThemeColorIndex;
    variant?: 'primary' | 'secondary' | 'tertiary';
    mini?: boolean;
    circle?: boolean;
    children?: any;
    className?: string;
    iconClass?: string;
    [props: string]: any;
}
export interface CustomIconButtonProps extends Omit<IconButtonProps, 'icon'> {
}
export declare const IconButton: ({ className, icon, iconClass, mini, circle, onClick, children, color, variant, ...props }: IconButtonProps) => import("@emotion/react/jsx-runtime").JSX.Element;
