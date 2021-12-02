export interface ConsusColors {
    strong: string,
    primary: string,
    secondary: string,
    error: string,
    warn: string,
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
            sm: number,
            md: number,
            lg: number,
        }
    },
    boxShadow: string,
    transitionDuration: string,
    border: string,
    borderRadius: number,
    spacing: {
        xs: number,
        sm: number,
        md: number,
        lg: number,
    }
}
