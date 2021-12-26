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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
var styles = function () { return ({
    padding: 0,
    border: 'none',
    lineHeight: 0,
    backgroundColor: 'transparent',
    outline: 'none',
    cursor: 'pointer',
    '&.inherit': {
        width: '100%',
        textAlign: 'inherit',
    }
}); };
export var ButtonWrapper = function (_a) {
    var children = _a.children, onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.inherit, inherit = _c === void 0 ? false : _c, props = __rest(_a, ["children", "onClick", "className", "inherit"]);
    return (_jsx("button", __assign({ css: styles, onClick: onClick, className: "".concat(className, " ").concat(inherit ? 'inherit' : '') }, props, { children: children }), void 0));
};
ButtonWrapper.propTypes = {
    children: PropTypes.node.isRequired,
    onClick: PropTypes.func.isRequired,
    inherit: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=ButtonWrapper.js.map