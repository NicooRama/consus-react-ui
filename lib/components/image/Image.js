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
exports.Image = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_2 = require("react");
var common_1 = require("../../styles/common");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  border: 1px solid ", ";\n  border-radius: ", "px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: ", "px;\n  width: 100%;\n  height: 100%;\n  background-color: white;\n\n  ", " {\n    max-height: 200px;\n  }\n"], ["\n  border: 1px solid ", ";\n  border-radius: ", "px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: ", "px;\n  width: 100%;\n  height: 100%;\n  background-color: white;\n\n  ", " {\n    max-height: 200px;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.colors.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xxs;
}, common_1.mobileMediaQuery);
var StyledImage = styled_1.default.img(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  max-width: 100%;\n  max-height: 100%;\n  ", "\n  background-position: center;\n  background-size: contain;\n  object-fit: contain;\n  min-width: 80%;\n  min-height: 80%;\n"], ["\n  max-width: 100%;\n  max-height: 100%;\n  ", "\n  background-position: center;\n  background-size: contain;\n  object-fit: contain;\n  min-width: 80%;\n  min-height: 80%;\n"])), function (_a) {
    var placeholder = _a.placeholder;
    return placeholder && (0, react_1.css)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n        background: url(", ") no-repeat;\n      "], ["\n        background: url(", ") no-repeat;\n      "])), placeholder);
});
var Image = function (_a) {
    var src = _a.src, alt = _a.alt, placeholder = _a.placeholder, props = __rest(_a, ["src", "alt", "placeholder"]);
    var _b = (0, react_2.useState)(true), loading = _b[0], setLoading = _b[1];
    var theme = (0, react_1.useTheme)();
    var onLoadFinish = function () {
        setLoading(false);
    };
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ theme: theme }, props, { children: (0, jsx_runtime_1.jsx)(StyledImage, { theme: theme, src: src, alt: alt, placeholder: loading && placeholder, onLoad: onLoadFinish }, void 0) }), void 0));
};
exports.Image = Image;
var templateObject_1, templateObject_2, templateObject_3;
