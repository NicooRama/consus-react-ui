import { ConsusTheme } from "../../styles/theme.interface";

const commonColors = {
    color: 'white',
    svg: {
        path: {
            fill: 'white'
        }
    }
}

export const toastGlobals = (theme: ConsusTheme) => ({
    '.Toast-class': {
        borderRadius: theme.borderRadius,
        boxShadow: '0 0 12px #000',
        '&.Toastify__toast--error': {
            backgroundColor: theme.colors.error.normal,
            ...commonColors,
        },
        '&.Toastify__toast--success': {
            backgroundColor: theme.colors.success.dark,
            ...commonColors,
        },
        '&.Toastify__toast--info': {
            backgroundColor: theme.colors.info.dark,
            ...commonColors,
        },
        '&.Toastify__toast--warning': {
            backgroundColor: theme.colors.warn.dark,
            ...commonColors,
        },

        button: {
            opacity: 1,
        }
    },
    '.Toast-body-class': {
        alignItems: 'center',
        fontSize: 15,
        lineHeight: 'normal',
        letterSpacing: 'normal'
    }
});
