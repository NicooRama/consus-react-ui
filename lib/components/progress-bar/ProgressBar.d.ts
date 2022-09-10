import { ThemeColorIndex } from "../../styles/theme.interface";
export interface ProgressBarProps {
    completed: number;
    color: ThemeColorIndex;
    [props: string]: any;
}
export declare const ProgressBar: ({ color, completed, ...props }: ProgressBarProps) => import("@emotion/react/jsx-runtime").JSX.Element;
