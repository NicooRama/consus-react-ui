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
exports.HamburgerButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var Line = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  height: 3px;\n  border-radius: ", "px;\n  width: 25px;\n  background-color: ", ";\n"], ["\n  height: 3px;\n  border-radius: ", "px;\n  width: 25px;\n  background-color: ", ";\n"])), function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.sidebar.text.normal;
});
var Container = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  display: flex;\n  gap: 6px;\n  padding: ", "px;\n  flex-direction: column;\n  width: fit-content;\n  cursor: pointer;\n  \n  &:hover {\n    transition-duration: 0.2s;\n    * {\n      background-color: ", ";   \n    }\n  }\n  \n  &:active {\n    transition-duration: 0.2s;\n    background-color: ", ";\n    border-radius: 50px;\n    div {\n      background-color: ", ";\n    }\n  }\n"], ["\n  display: flex;\n  gap: 6px;\n  padding: ", "px;\n  flex-direction: column;\n  width: fit-content;\n  cursor: pointer;\n  \n  &:hover {\n    transition-duration: 0.2s;\n    * {\n      background-color: ", ";   \n    }\n  }\n  \n  &:active {\n    transition-duration: 0.2s;\n    background-color: ", ";\n    border-radius: 50px;\n    div {\n      background-color: ", ";\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.sidebar.text.hover;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.sidebar.background.hover;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.sidebar.text.active;
});
var HamburgerButton = function (_a) {
    var onClick = _a.onClick, props = __rest(_a, ["onClick"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme, onClick: onClick, role: 'button' }, props, { children: [(0, jsx_runtime_1.jsx)(Line, { theme: theme }, void 0), (0, jsx_runtime_1.jsx)(Line, { theme: theme }, void 0), (0, jsx_runtime_1.jsx)(Line, { theme: theme }, void 0)] }), void 0));
};
exports.HamburgerButton = HamburgerButton;
var templateObject_1, templateObject_2;
