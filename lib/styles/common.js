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
export var mobileMediaQuery = '@media (max-width: 991px)';
export var border = function (colors) { return "1px solid ".concat(colors.border); };
export var boxShadow = function (color) {
    if (color === void 0) { color = 'rgba(0, 0, 0, 0.15)'; }
    return "0px 2px 5px ".concat(color);
};
export var borderRadius = 4;
export var transitionDuration = '1s';
export var fullBorder = function (colors) { return ({
    border: border(colors),
    borderRadius: borderRadius
}); };
export var card = function (colors) { return (__assign(__assign({}, fullBorder(colors)), { boxShadow: boxShadow(), '&.active': {
        boxShadow: boxShadow(colors.primary),
        borderColor: colors.primary,
        transitionDuration: '0.8s'
    } })); };
export var flexCenter = {
    display: 'flex',
    alignItems: 'center'
};
export var allInline = {
    '& > *': {
        display: 'inline-block',
        marginRight: '0.25rem',
    }
};
//# sourceMappingURL=common.js.map