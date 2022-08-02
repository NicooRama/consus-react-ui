import { ConsusColors } from "./theme.interface";
export declare const mobileMediaQuery = "@media (max-width: 991px)";
export declare const border: (colors: ConsusColors) => string;
export declare const boxShadow: (color?: string) => string;
export declare const borderRadius = 4;
export declare const transitionDuration = "1s";
export declare const fullBorder: (colors: ConsusColors) => {
    border: string;
    borderRadius: number;
};
export declare const card: (colors: ConsusColors) => {
    boxShadow: string;
    '&.active': {
        boxShadow: string;
        borderColor: {
            darkest: string;
            darken: string;
            dark: string;
            normal: string;
            light: string;
            lighten: string;
            lightest: string;
        };
        transitionDuration: string;
    };
    border: string;
    borderRadius: number;
};
export declare const flexCenter: {
    display: string;
    alignItems: string;
};
export declare const allInline: {
    '& > *': {
        display: string;
        marginRight: string;
    };
};
