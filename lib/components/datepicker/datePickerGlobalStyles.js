"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.datePickerGlobalStyles = void 0;
var datePickerGlobalStyles = function (theme) {
    var colors = theme.colors;
    var daySelected = {
        backgroundColor: colors.primary.normal,
        color: colors.calendarText,
        transitionDuration: theme.transitionDuration,
        '&:hover': {
            backgroundColor: colors.primary.darken,
        }
    };
    var rangeStyles = {
        backgroundColor: colors.primary.dark,
        opacity: 0.5,
        color: colors.calendarText,
        '&:hover': {
            backgroundColor: colors.primary.darken,
        },
    };
    return {
        '.react-datepicker-popper': {
            zIndex: 20,
        },
        '.react-datepicker': {
            borderColor: colors.border,
        },
        '.react-datepicker-wrapper > div > input': {
            maxWidth: "-webkit-fill-available",
            width: '100%',
            padding: theme.spacing.sm,
            border: theme.border,
            borderColor: theme.colors.inputs.border,
            borderRadius: theme.inputs.borderRadius,
            lineHeight: 0,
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
        '.react-datepicker__day--selected': __assign({}, daySelected),
        '.react-datepicker__day--keyboard-selected': __assign({}, daySelected),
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
                                    backgroundColor: colors.primary.normal,
                                    color: colors.calendarText,
                                    transitionDuration: '0.2s',
                                    '&:hover': {
                                        backgroundColor: colors.primary.darken,
                                    }
                                }
                            }
                        }
                    }
                }
            }
        },
        '.react-datepicker__day--in-selecting-range': __assign(__assign({}, rangeStyles), { '&:not(.react-datepicker__day--in-range)': __assign({}, rangeStyles) }),
        '.react-datepicker__day--in-range:not(.react-datepicker__day--selected)': __assign({}, rangeStyles),
    };
};
exports.datePickerGlobalStyles = datePickerGlobalStyles;
