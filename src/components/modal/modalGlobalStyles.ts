import {ConsusTheme} from "../../styles/theme.interface";
import {mobileMediaQuery} from "../../styles/common";

/**
 * react-modal library
 * @param theme
 */
export const modalGlobalStyles = (theme: ConsusTheme) =>
    ({
        ".ReactModal__Overlay": {
            zIndex: 20,
        },
        ".ReactModal__Content": {
            height: "fit-content",
            maxHeight: "85vh",
            width: "fit-content",
            margin: "0 auto",
            inset: `${theme.spacing.md}px !important`
        },
        [mobileMediaQuery]: {
            ".ReactModal__Content": {
                width: 'auto',
                margin: 0,
            }
        }
    })

