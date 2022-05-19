export type ThemeColorIndex =
    'strong'              |
    'primary'             |
    'secondary'           |
    'error'               |
    'warn'                |
    'success'             |
    'info'                |
    'text'                |
    'textButton'          |
    'secondaryTextButton' |
    'calendarText'

export interface ConsusColors {
    strong: string,
    primary: string,
    secondary: string,
    error: string,
    warn: string,
    success: string,
    info: string,
    text: string,
    textButton: string,
    secondaryTextButton: string,
    calendarText: string,

    typographic: {
        solid: string,
        fade: string,
    }

    inputs: {
        placeholder: string,
        border: string,
        disabled: string,
    }

    scrollbar: string,
    disabled: string,
    border: string,
    boxShadow: string,
}

export interface ConsusTheme {
    colors: ConsusColors,
    font: {
        size: {
            xxs: number,
            xs: number,
            sm: number,
            md: number,
            lg: number,
            xlg: number,
        },
        weight: {
            bold: number,
            semiBold: number,
            regular: number,
            light: number,
        }
    },
    inputs: {
        borderRadius: number;
    },
    boxShadow: string,
    transitionDuration: string,
    border: string,
    borderRadius: number,
    spacing: {
        xxxs: number,
        xxs: number,
        xs: number,
        sm: number,
        md: number,
        lg: number,
    }
}
