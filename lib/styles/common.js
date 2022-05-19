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
exports.allInline = exports.flexCenter = exports.card = exports.fullBorder = exports.transitionDuration = exports.borderRadius = exports.boxShadow = exports.border = exports.mobileMediaQuery = void 0;
exports.mobileMediaQuery = '@media (max-width: 991px)';
var border = function (colors) { return "1px solid ".concat(colors.border); };
exports.border = border;
var boxShadow = function (color) {
    if (color === void 0) { color = 'rgba(0, 0, 0, 0.15)'; }
    return "0px 2px 5px ".concat(color);
};
exports.boxShadow = boxShadow;
exports.borderRadius = 4;
exports.transitionDuration = '1s';
var fullBorder = function (colors) { return ({
    border: (0, exports.border)(colors),
    borderRadius: exports.borderRadius
}); };
exports.fullBorder = fullBorder;
var card = function (colors) { return (__assign(__assign({}, (0, exports.fullBorder)(colors)), { boxShadow: (0, exports.boxShadow)(), '&.active': {
        boxShadow: (0, exports.boxShadow)(colors.primary),
        borderColor: colors.primary,
        transitionDuration: '0.8s'
    } })); };
exports.card = card;
exports.flexCenter = {
    display: 'flex',
    alignItems: 'center'
};
exports.allInline = {
    '& > *': {
        display: 'inline-block',
        marginRight: '0.25rem',
    }
};
//# sourceMappingURL=common.js.map