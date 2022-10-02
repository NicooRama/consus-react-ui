"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.optionStyles = exports.optionsStyles = void 0;
var optionsStyles = function (theme) { return ({
    border: "solid 1px ".concat(theme.colors.inputs.border),
    borderRadius: theme.inputs.borderRadius,
    cursor: 'pointer',
    width: 'inherit',
    backgroundColor: 'white',
    color: theme.colors.typographic.solid,
    borderColor: theme.colors.inputs.border,
    paddingTop: theme.spacing.xxs,
    paddingBottom: theme.spacing.xxs,
    marginTop: -1,
    zIndex: 1,
    maxHeight: 152,
    overflow: 'auto',
}); };
exports.optionsStyles = optionsStyles;
var optionStyles = function (theme) { return ({
    width: 'inherit',
    padding: "".concat(theme.spacing.xs, "px ").concat(theme.spacing.sm, "px"),
    textAlign: 'left',
    fontSize: theme.font.size.sm,
    '&:hover, &:focus': {
        backgroundColor: theme.colors.primary.normal,
        transitionDuration: '0.2s',
    },
    '&:first-of-type': {
        borderTopLeftRadius: theme.inputs.borderRadius,
        borderTopRightRadius: theme.inputs.borderRadius,
    },
    '&:last-of-type': {
        borderBottomLeftRadius: theme.inputs.borderRadius,
        borderBottomRightRadius: theme.inputs.borderRadius,
    },
}); };
exports.optionStyles = optionStyles;
