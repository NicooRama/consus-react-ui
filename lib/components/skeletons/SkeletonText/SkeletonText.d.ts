/// <reference types="react" />
import { FontSize } from "../../../styles/theme.interface";
export interface SkeletonTextProps {
    width?: string;
    size?: FontSize;
}
export declare const SkeletonText: import("@emotion/styled").StyledComponent<{
    theme?: import("@emotion/react").Theme | undefined;
    as?: import("react").ElementType<any> | undefined;
} & SkeletonTextProps, import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, {}>;
