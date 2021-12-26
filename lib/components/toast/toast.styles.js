const commonColors = {
    color: 'white',
    svg: {
        path: {
            fill: 'white'
        }
    }
};
export const toastGlobals = (theme) => ({
    '.Toast-class': {
        borderRadius: theme.borderRadius,
        boxShadow: '0 0 12px #000',
        '&.Toastify__toast--error': Object.assign({ backgroundColor: theme.colors.error }, commonColors),
        '&.Toastify__toast--success': Object.assign({ backgroundColor: theme.colors.success }, commonColors),
        '&.Toastify__toast--info': Object.assign({ backgroundColor: theme.colors.info }, commonColors),
        '&.Toastify__toast--warning': Object.assign({ backgroundColor: theme.colors.warn }, commonColors),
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
//# sourceMappingURL=toast.styles.js.map