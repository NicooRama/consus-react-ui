export type ThemeColorIndex =
    'strong' |
    'primary' |
    'secondary' |
    'error' |
    'warn' |
    'success' |
    'info' |
    'text' |
    'textButton' |
    'secondaryTextButton' |
    'calendarText' |
    'tag'

export type FontSize = 'xxs' |
    'xs' |
    'sm' |
    'md' |
    'lg' |
    'xlg'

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
    calendarText: string,
    tag: string,

    gray: {
        g100: string;
        g200: string;
        g300: string;
        g400: string;
        g500: string;
        g600: string;
        g700: string;
        g800: string;
        g900: string;
    }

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
            xxlg: number,
            xxxlg: number,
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
        xs: number,
        xxs: number,
        sm: number,
        md: number,
        lg: number,
        xlg: number,
        x1: number,
        x2: number,
        x3: number,
        x4: number,
    }
}
