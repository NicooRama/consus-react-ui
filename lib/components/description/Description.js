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
exports.Description = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n    word-break: break-all;\n  \n    p:first-of-type {\n      margin: 0;\n    }\n  \n    p, ul, ol, pre, blockquote {\n      margin-top: ", "px;\n      margin-bottom: ", "px;\n    }\n    \n    pre {\n      background-color: ", ";\n      padding: ", "px;\n      border-radius: ", "px;\n    }\n  \n    blockquote {\n      border-left: 4px solid ", ";\n      color: ", ";\n      font-family: 'Hoefler Text', 'Georgia', serif;\n      font-style: italic;\n      margin-left: 0;\n      margin-right: 0;\n      padding: ", "px ", "px;\n    }\n  \n    ul, ol {\n      padding-left: 24px;\n      ul, ol {\n        margin: 0;\n      }\n    }\n"], ["\n    word-break: break-all;\n  \n    p:first-of-type {\n      margin: 0;\n    }\n  \n    p, ul, ol, pre, blockquote {\n      margin-top: ", "px;\n      margin-bottom: ", "px;\n    }\n    \n    pre {\n      background-color: ", ";\n      padding: ", "px;\n      border-radius: ", "px;\n    }\n  \n    blockquote {\n      border-left: 4px solid ", ";\n      color: ", ";\n      font-family: 'Hoefler Text', 'Georgia', serif;\n      font-style: italic;\n      margin-left: 0;\n      margin-right: 0;\n      padding: ", "px ", "px;\n    }\n  \n    ul, ol {\n      padding-left: 24px;\n      ul, ol {\n        margin: 0;\n      }\n    }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.gray.lightest;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.gray.lighten;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.gray.darken;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var Description = function (_a) {
    var content = _a.content, props = __rest(_a, ["content"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ dangerouslySetInnerHTML: { __html: content }, theme: theme }, props), void 0));
};
exports.Description = Description;
var templateObject_1;
