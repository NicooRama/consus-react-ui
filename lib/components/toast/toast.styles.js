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
exports.toastGlobals = void 0;
var commonColors = {
    color: 'white',
    svg: {
        path: {
            fill: 'white'
        }
    }
};
var toastGlobals = function (theme) { return ({
    '.Toast-class': {
        borderRadius: theme.borderRadius,
        boxShadow: '0 0 12px #000',
        '&.Toastify__toast--error': __assign({ backgroundColor: theme.colors.error }, commonColors),
        '&.Toastify__toast--success': __assign({ backgroundColor: theme.colors.success }, commonColors),
        '&.Toastify__toast--info': __assign({ backgroundColor: theme.colors.info }, commonColors),
        '&.Toastify__toast--warning': __assign({ backgroundColor: theme.colors.warn }, commonColors),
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
}); };
exports.toastGlobals = toastGlobals;
//# sourceMappingURL=toast.styles.js.map