"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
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
var polished_1 = require("polished");
var styled_1 = __importDefault(require("@emotion/styled"));
var common_1 = require("../../styles/common");
var react_1 = require("@emotion/react");
var utils_1 = require("../../utils");
var commonCss = function (theme, color, tag) { return (0, react_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: block;\n  width: ", ";\n  user-select: none;\n  line-height: ", "px;\n  font-size: ", "px;\n  font-weight: ", ";\n  border: 2px solid ", ";\n  border-radius: ", "px;\n  outline: none;\n  padding: ", "px ", "px;\n\n  cursor: pointer;\n\n  \n  ", " {\n    width: 100%;\n    justify-content: center;\n  }\n\n  &:disabled {\n    opacity: 0.5;\n    pointer-events: none;\n  }\n"], ["\n  display: block;\n  width: ", ";\n  user-select: none;\n  line-height: ", "px;\n  font-size: ", "px;\n  font-weight: ", ";\n  border: 2px solid ", ";\n  border-radius: ", "px;\n  outline: none;\n  padding: ", "px ", "px;\n\n  cursor: pointer;\n\n  \n  ", " {\n    width: 100%;\n    justify-content: center;\n  }\n\n  &:disabled {\n    opacity: 0.5;\n    pointer-events: none;\n  }\n"])), tag === 'button' ? 'auto' : 'fit-content', theme.spacing.sm * 2, theme.font.size.sm, theme.font.weight.semiBold, (0, utils_1.getIn)(theme.colors, color), theme.borderRadius, theme.spacing.xs, theme.spacing.sm, common_1.mobileMediaQuery); };
var PrimaryButton = function (tag) { return (0, styled_1.default)(tag)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  ", ";\n\n  background-color: ", ";\n  color: ", ";\n\n  &:hover, &.active {\n    transition-duration: 0.2s;\n    background-color: ", ";\n    border-color: ", ";\n  }\n\n  &:focus, &.focus {\n    transition-duration: 0.2s;\n    box-shadow: ", ";\n  }\n"], ["\n  ", ";\n\n  background-color: ", ";\n  color: ", ";\n\n  &:hover, &.active {\n    transition-duration: 0.2s;\n    background-color: ", ";\n    border-color: ", ";\n  }\n\n  &:focus, &.focus {\n    transition-duration: 0.2s;\n    box-shadow: ", ";\n  }\n"])), function (_a) {
    var theme = _a.theme, color = _a.color;
    return commonCss(theme, color, tag);
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, utils_1.getIn)(theme.colors, color);
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.textButton;
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, polished_1.adjustHue)(347, (0, utils_1.getIn)(theme.colors, color));
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, polished_1.adjustHue)(347, (0, utils_1.getIn)(theme.colors, color));
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return "0 0 0 0.2rem ".concat((0, polished_1.lighten)(0.2, (0, utils_1.getIn)(theme.colors, color)));
}); };
var SecondaryButton = function (tag) { return (0, styled_1.default)(tag)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  ", ";\n  background: transparent;\n  color: ", ";\n  // Substract 1 for the border width\n  padding-top: ", "px;\n  padding-bottom: ", "px;\n\n  &:hover, &.active {\n    transition-duration: 0.2s;\n    background-color: ", ";\n    border-color: ", ";\n    color: ", ";\n  }\n\n  &:focus, &.focus {\n    transition-duration: 0.2s;\n    box-shadow: ", ";\n  }\n"], ["\n  ", ";\n  background: transparent;\n  color: ", ";\n  // Substract 1 for the border width\n  padding-top: ", "px;\n  padding-bottom: ", "px;\n\n  &:hover, &.active {\n    transition-duration: 0.2s;\n    background-color: ", ";\n    border-color: ", ";\n    color: ", ";\n  }\n\n  &:focus, &.focus {\n    transition-duration: 0.2s;\n    box-shadow: ", ";\n  }\n"])), function (_a) {
    var theme = _a.theme, color = _a.color;
    return commonCss(theme, color, tag);
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, utils_1.getIn)(theme.colors, color);
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs - 1;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs - 1;
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, polished_1.adjustHue)(347, (0, utils_1.getIn)(theme.colors, color));
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, polished_1.adjustHue)(347, (0, utils_1.getIn)(theme.colors, color));
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.textButton;
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return "0 0 0 0.2rem ".concat((0, polished_1.lighten)(0.2, (0, utils_1.getIn)(theme.colors, color)));
}); };
var TertiaryButton = function (tag) { return (0, styled_1.default)(tag)(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n  ", ";\n  background: transparent;\n  border-color: transparent;\n  color: ", ";\n\n  &:hover, &.active {\n    transition-duration: 0.2s;\n    text-decoration: underline;\n  }\n;\n\n  &:focus, &.focus {\n    transition-duration: 0.2s;\n    box-shadow: ", ";\n  }\n\n"], ["\n  ", ";\n  background: transparent;\n  border-color: transparent;\n  color: ", ";\n\n  &:hover, &.active {\n    transition-duration: 0.2s;\n    text-decoration: underline;\n  }\n;\n\n  &:focus, &.focus {\n    transition-duration: 0.2s;\n    box-shadow: ", ";\n  }\n\n"])), function (_a) {
    var theme = _a.theme, color = _a.color;
    return commonCss(theme, color, tag);
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, utils_1.getIn)(theme.colors, color);
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return "0 0 0 0.2rem ".concat((0, polished_1.lighten)(0.2, (0, utils_1.getIn)(theme.colors, color)));
}); };
var buildComponent = function (variant, tag) {
    if (variant === 'primary') {
        return PrimaryButton(tag);
    }
    ;
    if (variant === 'secondary') {
        return SecondaryButton(tag);
    }
    ;
    return TertiaryButton(tag);
};
var Button = function (_a) {
    var _b = _a.tag, tag = _b === void 0 ? 'button' : _b, onClick = _a.onClick, children = _a.children, _c = _a.active, active = _c === void 0 ? false : _c, _d = _a.className, className = _d === void 0 ? "" : _d, _e = _a.color, color = _e === void 0 ? 'primary.normal' : _e, _f = _a.disabled, disabled = _f === void 0 ? false : _f, _g = _a.variant, variant = _g === void 0 ? 'primary' : _g, props = __rest(_a, ["tag", "onClick", "children", "active", "className", "color", "disabled", "variant"]);
    var theme = (0, react_1.useTheme)();
    var handleClick = !disabled ? onClick : function () {
    };
    var Component = buildComponent(variant, tag);
    return ((0, jsx_runtime_1.jsx)(Component, __assign({ color: color, className: "".concat(className, " ").concat(active ? 'active' : '', " ").concat(variant), disabled: disabled, onClick: handleClick, theme: theme, type: 'button' }, props, { children: children }), void 0));
};
exports.Button = Button;
var templateObject_1, templateObject_2, templateObject_3, templateObject_4;
