import { ConsusRender } from "../../types";
export interface OptionSelectorProps {
    options: any[];
    selected?: any;
    onChange: (option: any) => void;
    comparator?: (option: any) => boolean;
    render?: ConsusRender;
    [props: string]: any;
}
export declare const OptionSelector: ({ options, selected, onChange, comparator, render, ...props }: OptionSelectorProps) => import("@emotion/react/jsx-runtime").JSX.Element;
