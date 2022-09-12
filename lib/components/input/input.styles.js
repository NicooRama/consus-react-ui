"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputStyles = void 0;
var inputStyles = function (size) { return function (theme) { return ({
    width: 'fill-available',
    padding: theme.spacing[size],
    border: theme.border,
    borderColor: theme.colors.inputs.border,
    borderRadius: theme.inputs.borderRadius,
    backgroundColor: 'white',
    '&.fix-firefox': {
        width: '-moz-available',
    },
    '&:disabled': {
        backgroundColor: theme.colors.disabled
    }
}); }; };
exports.inputStyles = inputStyles;
