import { ReactElement } from "react";
import { TextProps } from "../text/Text";
export interface CollapseProps {
    title: string | (() => ReactElement);
    titleProps?: Partial<TextProps>;
    initialOpen?: boolean;
    children: any;
    showArrow?: boolean;
    className?: string;
}
export declare const Collapse: ({ title: Title, titleProps, children, initialOpen, showArrow, className }: CollapseProps) => import("@emotion/react/jsx-runtime").JSX.Element;
