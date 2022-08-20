import { ConsusRender } from "../../types";
import { ConsusTheme } from "../../styles/theme.interface";
export interface OptionSelectorProps {
    options: any[];
    selected?: any;
    onChange: (option: any) => void;
    comparator?: (option: any) => boolean;
    render?: ConsusRender;
    theme?: ConsusTheme;
    [props: string]: any;
}
export declare const OptionSelector: ({ options, selected, onChange, comparator, render, theme, ...props }: OptionSelectorProps) => import("@emotion/react/jsx-runtime").JSX.Element;
