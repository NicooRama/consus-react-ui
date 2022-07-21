import { ConsusRender } from "../../types";
import { ThemeColorIndex } from "../../styles/theme.interface";
export interface TagListProps {
    color?: ThemeColorIndex;
    items: any[];
    render?: ConsusRender;
    className?: string;
    onChange?: (item: any) => void;
    selected?: any;
}
export declare const TagList: ({ color, items, render, onChange, selected, className }: TagListProps) => import("@emotion/react/jsx-runtime").JSX.Element;
