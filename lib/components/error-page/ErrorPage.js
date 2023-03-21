"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorPage = exports.StyledNotFound = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var NotFound_1 = require("../not-found/NotFound");
var error_jpg_1 = __importDefault(require("./error.jpg"));
exports.StyledNotFound = (0, styled_1.default)(NotFound_1.NotFound)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  img {\n    filter: grayscale(100%);\n    margin-bottom: ", "px;\n  }\n  button {\n    margin-top: ", "px;\n  }\n"], ["\n  img {\n    filter: grayscale(100%);\n    margin-bottom: ", "px;\n  }\n  button {\n    margin-top: ", "px;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.lg;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.lg;
});
var ErrorPage = function (_a) {
    var onClick = _a.onClick, _b = _a.message, message = _b === void 0 ? 'Ha ocurrido un error inesperado' : _b, _c = _a.buttonText, buttonText = _c === void 0 ? 'Volver a la página principal' : _c;
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(exports.StyledNotFound, { message: message, illustration: error_jpg_1.default, buttonText: buttonText, onClick: onClick, theme: theme }, void 0));
};
exports.ErrorPage = ErrorPage;
var templateObject_1;
