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
exports.IconButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var Button_1 = require("../button/Button");
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var react_1 = require("@emotion/react");
var common_1 = require("../../styles/common");
var styled_1 = __importDefault(require("@emotion/styled"));
var StyledButton = (0, styled_1.default)(Button_1.Button)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  align-items: center;\n  flex-wrap: wrap;\n  \n  .children {\n    display: inline-flex\n  }\n\n  &.circle {\n    border-radius: 50px;\n    position: relative;\n    padding: ", ";\n    ", " {\n      width: auto;\n    }\n  }\n\n  &.circle:not(&.with-children):not(&.mini) {\n    padding-top: ", "px;\n    padding-bottom: ", "px;\n  }\n  \n  &.mini {\n    font-size: ", "px;\n    padding ", ";\n    height: auto;\n    ", " {\n      width: auto;\n    }\n  }\n  \n  &.with-children {\n    width: auto;\n    ", " {\n      width: 100%;\n    }\n  }\n"], ["\n  display: flex;\n  gap: ", "px;\n  align-items: center;\n  flex-wrap: wrap;\n  \n  .children {\n    display: inline-flex\n  }\n\n  &.circle {\n    border-radius: 50px;\n    position: relative;\n    padding: ", ";\n    ", " {\n      width: auto;\n    }\n  }\n\n  &.circle:not(&.with-children):not(&.mini) {\n    padding-top: ", "px;\n    padding-bottom: ", "px;\n  }\n  \n  &.mini {\n    font-size: ", "px;\n    padding ", ";\n    height: auto;\n    ", " {\n      width: auto;\n    }\n  }\n  \n  &.with-children {\n    width: auto;\n    ", " {\n      width: 100%;\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return "".concat((theme.spacing.sm / 2) + 1, "px ").concat(theme.spacing.sm, "px");
}, common_1.mobileMediaQuery, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 1;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 1;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.xxs;
}, function (_a) {
    var theme = _a.theme;
    return "".concat(theme.spacing.xxs, "px ").concat(theme.spacing.xxs + 0.75, "px");
}, common_1.mobileMediaQuery, common_1.mobileMediaQuery);
var IconButton = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, icon = _a.icon, _c = _a.iconClass, iconClass = _c === void 0 ? "" : _c, _d = _a.mini, mini = _d === void 0 ? false : _d, _e = _a.circle, circle = _e === void 0 ? false : _e, onClick = _a.onClick, children = _a.children, _f = _a.color, color = _f === void 0 ? 'primary.normal' : _f, _g = _a.variant, variant = _g === void 0 ? 'primary' : _g, props = __rest(_a, ["className", "icon", "iconClass", "mini", "circle", "onClick", "children", "color", "variant"]);
    var theme = (0, react_1.useTheme)();
    var generateClass = function () {
        var generatedClass = "";
        if (circle)
            generatedClass += "circle ";
        if (mini)
            generatedClass += "mini ";
        if (children)
            generatedClass += "with-children ";
        generatedClass += className;
        return generatedClass;
    };
    return ((0, jsx_runtime_1.jsxs)(StyledButton, __assign({ className: generateClass(), onClick: onClick, color: color, theme: theme, variant: variant }, props, { children: [(0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, { icon: icon, className: "icon ".concat(iconClass, " ").concat(!!children && "with-brother") }, void 0), (!!children && (0, jsx_runtime_1.jsx)("div", __assign({ className: "children" }, { children: children }), void 0))] }), void 0));
};
exports.IconButton = IconButton;
var templateObject_1;
