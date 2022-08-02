import { ThemeColorIndex } from "../../styles/theme.interface";
export interface DividerProps {
    color?: ThemeColorIndex;
    className?: string;
    [props: string]: any;
}
export declare const Divider: ({ className, color, ...props }: DividerProps) => import("@emotion/react/jsx-runtime").JSX.Element;
