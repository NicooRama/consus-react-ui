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
import { lighten, adjustHue } from "polished";
var styles = function (color) { return function (theme) {
    var colors = theme.colors, font = theme.font;
    var hoverOrActive = { backgroundColor: adjustHue(347, colors[color]) };
    var focus = { boxShadow: "0 0 0 0.2rem ".concat(lighten(0.2, colors[color])) };
    return {
        backgroundColor: colors[color],
        color: colors.textButton,
        outline: "none",
        border: 0,
        borderRadius: theme.borderRadius,
        padding: "".concat(theme.spacing.xs, "px ").concat(theme.spacing.sm, "px"),
        lineHeight: "".concat(theme.spacing.sm * 2, "px"),
        fontSize: font.size.sm,
        cursor: 'pointer',
        '&:hover': hoverOrActive,
        '&.active': hoverOrActive,
        '&:focus': focus,
        '&.focus': focus,
    };
}; };
export var Button = function (_a) {
    var onClick = _a.onClick, children = _a.children, _b = _a.active, active = _b === void 0 ? false : _b, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.color, color = _d === void 0 ? 'primary' : _d, props = __rest(_a, ["onClick", "children", "active", "className", "color"]);
    return (_jsx("button", __assign({ css: styles(color), className: "".concat(className, " ").concat(active ? 'active' : ''), onClick: onClick }, props, { children: children }), void 0));
};
Button.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Button.js.map