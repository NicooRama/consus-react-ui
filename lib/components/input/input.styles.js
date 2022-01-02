"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputStyles = void 0;
var inputStyles = function (size) { return function (theme) { return ({
    maxWidth: "-webkit-fill-available",
    width: '100%',
    padding: theme.spacing[size],
    border: theme.border,
    borderColor: theme.colors.inputs.border,
    borderRadius: theme.inputs.borderRadius,
    lineHeight: 0,
}); }; };
exports.inputStyles = inputStyles;
//# sourceMappingURL=input.styles.js.map