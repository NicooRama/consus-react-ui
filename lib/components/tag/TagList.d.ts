import { ConsusRender } from "../../types";
import { ThemeColorIndex } from "../../styles/theme.interface";
export interface TagListProps {
    color?: ThemeColorIndex;
    items: any[];
    render?: ConsusRender;
    className?: string;
    onChange?: (item: any) => void;
    conditionalClassName?: (item: any, index?: number) => string;
    selected?: any;
    [props: string]: any;
}
export declare const TagList: ({ color, items, render, onChange, selected, conditionalClassName, className, ...props }: TagListProps) => import("@emotion/react/jsx-runtime").JSX.Element;
