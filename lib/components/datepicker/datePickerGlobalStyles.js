export const datePickerGlobalStyles = (theme) => {
    const colors = theme.colors;
    const daySelected = {
        backgroundColor: colors.primary,
        color: colors.calendarText,
        transitionDuration: theme.transitionDuration,
        '&:hover': {
            backgroundColor: colors.strong,
        }
    };
    const rangeStyles = {
        backgroundColor: colors.secondary,
        opacity: 0.5,
        color: colors.calendarText,
        '&:hover': {
            backgroundColor: colors.strong,
        },
    };
    return {
        '.react-datepicker': {
            borderColor: colors.border,
        },
        '.react-datepicker__header': {
            borderColor: colors.border,
            backgroundColor: colors.inputs.disabled,
        },
        '.react-datepicker__month-container': {
            '.react-datepicker__header': {
                borderColor: colors.border,
            },
        },
        '.react-datepicker__current-month': {
            textTransform: 'capitalize',
        },
        '.react-datepicker__day-name': {
            textTransform: 'capitalize',
        },
        '.react-datepicker__day--selected': Object.assign({}, daySelected),
        '.react-datepicker__day--keyboard-selected': Object.assign({}, daySelected),
        '.react-datepicker__time-container': {
            borderColor: colors.border,
            '.react-datepicker__time': {
                '.react-datepicker__header react-datepicker__header--time': {
                    borderColor: colors.border,
                },
                '.react-datepicker__time-box': {
                    ul: {
                        '&.react-datepicker__time-list': {
                            li: {
                                '&.react-datepicker__time-list-item': {
                                    height: 'auto',
                                },
                                '&.react-datepicker__time-list-item--selected': {
                                    backgroundColor: colors.primary,
                                    color: colors.calendarText,
                                    transitionDuration: '0.2s',
                                    '&:hover': {
                                        backgroundColor: colors.strong,
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '.react-datepicker__day--in-selecting-range': Object.assign(Object.assign({}, rangeStyles), { '&:not(.react-datepicker__day--in-range)': Object.assign({}, rangeStyles) }),
        '.react-datepicker__day--in-range:not(.react-datepicker__day--selected)': Object.assign({}, rangeStyles),
    };
};
//# sourceMappingURL=datePickerGlobalStyles.js.map