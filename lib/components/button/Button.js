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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var polished_1 = require("polished");
var common_1 = require("../../styles/common");
var styles = function (color) { return function (theme) {
    var _a;
    var colors = theme.colors, font = theme.font;
    var hoverOrActive = { backgroundColor: (0, polished_1.adjustHue)(347, colors[color]) };
    var focus = { boxShadow: "0 0 0 0.2rem ".concat((0, polished_1.lighten)(0.2, colors[color])) };
    return _a = {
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
            '&:disabled': {
                opacity: 0.5,
                pointerEvents: 'none',
            },
            '&.active': hoverOrActive,
            '&:focus': focus,
            '&.focus': focus
        },
        _a[common_1.mobileMediaQuery] = {
            width: '100%'
        },
        _a;
}; };
var Button = function (_a) {
    var onClick = _a.onClick, children = _a.children, _b = _a.active, active = _b === void 0 ? false : _b, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.color, color = _d === void 0 ? 'primary' : _d, _e = _a.disabled, disabled = _e === void 0 ? false : _e, props = __rest(_a, ["onClick", "children", "active", "className", "color", "disabled"]);
    var handleClick = !disabled ? onClick : function () { };
    return ((0, jsx_runtime_1.jsx)("button", __assign({ css: styles(color), className: "".concat(className, " ").concat(active ? 'active' : ''), disabled: disabled, onClick: handleClick }, props, { children: children }), void 0));
};
exports.Button = Button;
exports.Button.propTypes = {
    active: prop_types_1.default.bool,
    disabled: prop_types_1.default.bool,
    onClick: prop_types_1.default.func.isRequired,
    children: prop_types_1.default.node.isRequired,
    className: prop_types_1.default.string,
};
