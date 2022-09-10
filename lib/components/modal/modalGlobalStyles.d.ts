import { ConsusTheme } from "../../styles/theme.interface";
export declare const modalGlobalStyles: (theme: ConsusTheme) => {
    ".ReactModal__Overlay": {
        zIndex: number;
    };
    ".ReactModal__Content": {
        height: string;
        maxHeight: string;
        width: string;
        margin: string;
        inset: string;
    };
    "@media (max-width: 991px)": {
        ".ReactModal__Content": {
            width: string;
            margin: number;
        };
    };
};
