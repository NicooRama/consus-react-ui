import {darken} from 'polished';
import {ConsusTheme} from "../../styles/theme.interface";

export const scrollbarStyles = (theme: ConsusTheme) => ({
        "*::-webkit-scrollbar": {width: "8px", height: "8px"},
        "*::-webkit-scrollbar-track": {
            boxShadow: "inset 0 0 3px grey",
            borderRadius: "5px"
        },
        "*::-webkit-scrollbar-thumb": {background: theme.colors.primary.normal, borderRadius: "5px"},
        "*::-webkit-scrollbar-thumb:hover": {background: darken(0.1, theme.colors.primary.normal)}
    }
);
