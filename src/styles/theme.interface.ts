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
    typographic: {
        body: {
            xs: number;
            sm: number;
            md: number;
            lg: number;
        },
        subtitle: {
            xs: number;
            sm: number;
            md: number;
            lg: number;
        },
        title: {
            xs: number;
            sm: number;
            md: number;
            lg: number;
        }
    },
    font: {
        size: {
            xxs: number,
            xs: number,
            sm: number,
            md: number,
            lg: number,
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
