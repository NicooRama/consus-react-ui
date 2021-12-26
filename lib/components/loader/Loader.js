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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    '.loader': {
        border: '4px solid rgba(0, 0, 0, 0.1)',
        borderRadius: "50%",
        borderLeftColor: theme.colors.primary,
        animation: "spin 1s ease infinite",
        "@keyframes spin": {
            "0%": {
                transform: "rotate(0deg)"
            },
            "100%": {
                transform: "rotate(360deg)"
            }
        }
    },
    '&.center': {
        width: "100%",
        display: "flex",
        justifyContent: "center"
    }
}); };
export var Loader = function (_a) {
    var _b = _a.size, size = _b === void 0 ? 36 : _b, _c = _a.center, center = _c === void 0 ? true : _c, _d = _a.className, className = _d === void 0 ? "" : _d;
    return (_jsx("div", __assign({ css: styles, className: "".concat(className, " ").concat(center ? 'center' : '') }, { children: _jsx("div", { className: 'loader', style: { width: size, height: size } }, void 0) }), void 0));
};
Loader.propTypes = {
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=Loader.js.map