import { ConsusRender } from "../../types";
export interface RadioButtonGroupProps {
    options: any[];
    render?: ConsusRender;
    selected?: any;
    className?: string;
    comparator?: (option: any) => boolean;
    onCheck: (option: any) => void;
    disabled?: boolean;
    [props: string]: any;
}
export declare const RadioButtonGroup: ({ options, render, onCheck, selected, comparator, className, disabled, ...props }: RadioButtonGroupProps) => import("@emotion/react/jsx-runtime").JSX.Element;
