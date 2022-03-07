/// <reference types="react" />
import { ConsusTheme } from "../../styles/theme.interface";
import { SpacingType } from "../../types";
export interface SpacingProps {
    theme: ConsusTheme;
    spacing?: SpacingType;
}
export declare const Spacing: import("@emotion/styled").StyledComponent<{
    theme?: import("@emotion/react").Theme | undefined;
    as?: import("react").ElementType<any> | undefined;
} & SpacingProps, import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, {}>;
