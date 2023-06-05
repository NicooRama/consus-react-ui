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
exports.CircleImage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var Image_1 = require("./Image");
var StyledImage = (0, styled_1.default)(Image_1.Image)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  border: 1px solid ", ";\n  border-radius: ", "px;\n  width: ", "px;\n  height: ", "px;\n  min-width: ", "px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n\n  img {\n    max-width: ", "px;\n    max-height: ", "px;\n    border-radius: ", "px;\n  }\n  \n    ", "\n"], ["\n  border: 1px solid ", ";\n  border-radius: ", "px;\n  width: ", "px;\n  height: ", "px;\n  min-width: ", "px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n\n  img {\n    max-width: ", "px;\n    max-height: ", "px;\n    border-radius: ", "px;\n  }\n  \n    ", "\n"])), function (_a) {
    var theme = _a.theme;
    return theme.colors.border;
}, function (_a) {
    var size = _a.size;
    return size * 2;
}, function (_a) {
    var size = _a.size;
    return size + 2;
}, function (_a) {
    var size = _a.size;
    return size + 2;
}, function (_a) {
    var size = _a.size;
    return size + 2;
}, function (_a) {
    var size = _a.size;
    return size;
}, function (_a) {
    var size = _a.size;
    return size;
}, function (_a) {
    var size = _a.size;
    return size;
}, function (_a) {
    var clickeable = _a.clickeable;
    return clickeable && (0, react_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n          &:hover {\n            transition-duration: 0.1s;\n            cursor: pointer;\n            filter: opacity(50%);  \n          }\n        "], ["\n          &:hover {\n            transition-duration: 0.1s;\n            cursor: pointer;\n            filter: opacity(50%);  \n          }\n        "])));
});
var CircleImage = function (_a) {
    var _b = _a.size, size = _b === void 0 ? 50 : _b, _c = _a.clickeable, clickeable = _c === void 0 ? false : _c, props = __rest(_a, ["size", "clickeable"]);
    return (0, jsx_runtime_1.jsx)(StyledImage, __assign({ clickeable: clickeable, size: size }, props), void 0);
};
exports.CircleImage = CircleImage;
var templateObject_1, templateObject_2;
