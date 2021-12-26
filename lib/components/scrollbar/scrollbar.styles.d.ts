import { ConsusTheme } from "../../styles/theme.interface";
export declare const scrollbarStyles: (theme: ConsusTheme) => {
    "*::-webkit-scrollbar": {
        width: string;
        height: string;
    };
    "*::-webkit-scrollbar-track": {
        boxShadow: string;
        borderRadius: string;
    };
    "*::-webkit-scrollbar-thumb": {
        background: string;
        borderRadius: string;
    };
    "*::-webkit-scrollbar-thumb:hover": {
        background: string;
    };
};
