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
exports.Badge = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var utils_1 = require("../../utils");
var Text_1 = require("../text/Text");
var Container = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  width: fit-content;\n  padding: ", ";\n  border-radius: 12px;\n  background-color: ", ";\n  border: 1px solid ", ";\n  display: flex;\n  align-items: center;\n\n  p {\n    color: ", ";\n  }\n\n  ", "\n"], ["\n  width: fit-content;\n  padding: ", ";\n  border-radius: 12px;\n  background-color: ", ";\n  border: 1px solid ", ";\n  display: flex;\n  align-items: center;\n\n  p {\n    color: ", ";\n  }\n\n  ", "\n"])), function (_a) {
    var theme = _a.theme;
    return "".concat(theme.spacing.xxs, "px ").concat(theme.spacing.xs, "px");
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, utils_1.getIn)(theme.colors, color);
}, function (_a) {
    var theme = _a.theme, border = _a.border;
    return (0, utils_1.getIn)(theme.colors, border);
}, function (_a) {
    var theme = _a.theme, textColor = _a.textColor;
    return textColor ? (0, utils_1.getIn)(theme.colors, textColor) : 'white';
}, function (_a) {
    var variant = _a.variant, theme = _a.theme;
    return variant && variant !== 'custom' && (0, react_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n            background-color: ", ";\n            border: 1px solid ", ";\n            p {\n              color: ", ";\n            }\n          "], ["\n            background-color: ", ";\n            border: 1px solid ", ";\n            p {\n              color: ", ";\n            }\n          "])), (0, utils_1.getIn)(theme.colors, "".concat(variant, ".light")), (0, utils_1.getIn)(theme.colors, "".concat(variant, ".darkest")), (0, utils_1.getIn)(theme.colors, "".concat(variant, ".darkest")));
});
var Badge = function (_a) {
    var _b = _a.variant, variant = _b === void 0 ? 'custom' : _b, children = _a.children, _c = _a.onClick, onClick = _c === void 0 ? function () {
    } : _c, _d = _a.color, color = _d === void 0 ? 'primary.normal' : _d, _e = _a.border, border = _e === void 0 ? color : _e, textColor = _a.textColor, _f = _a.className, className = _f === void 0 ? "" : _f, props = __rest(_a, ["variant", "children", "onClick", "color", "border", "textColor", "className"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ theme: theme, variant: variant, role: 'button', color: color, border: border, textColor: textColor, onClick: onClick, className: className }, { children: (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({}, props, { size: 'xxs' }, { children: children }), void 0) }), void 0));
};
exports.Badge = Badge;
var templateObject_1, templateObject_2;
