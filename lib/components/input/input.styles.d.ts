import { Spacing } from "../../types";
import { ConsusTheme } from "../../styles/theme.interface";
export declare const inputStyles: (size: Spacing) => (theme: ConsusTheme) => {
    width: string;
    padding: number;
    border: string;
    borderColor: string;
    borderRadius: number;
    lineHeight: number;
    '&.fix-firefox': {
        width: string;
    };
};
