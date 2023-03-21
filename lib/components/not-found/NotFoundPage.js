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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundPage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var NotFound_1 = require("./NotFound");
var styled_1 = __importDefault(require("@emotion/styled"));
var Container_1 = require("../container/Container");
var common_1 = require("../../styles/common");
var react_1 = require("@emotion/react");
var StyledContainer = (0, styled_1.default)(Container_1.Container)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  margin-top: ", "px;\n\n  ", " {\n    margin-top: 0;\n  }\n  \n  p {\n    margin-bottom: ", "px;\n  }\n"], ["\n  margin-top: ", "px;\n\n  ", " {\n    margin-top: 0;\n  }\n  \n  p {\n    margin-bottom: ", "px;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xlg * 4;
}, common_1.mobileMediaQuery, function (_a) {
    var theme = _a.theme;
    return theme.spacing.lg;
});
var NotFoundPage = function (props) {
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(StyledContainer, __assign({ theme: theme }, { children: (0, jsx_runtime_1.jsx)(NotFound_1.NotFound, __assign({}, props), void 0) }), void 0));
};
exports.NotFoundPage = NotFoundPage;
var templateObject_1;
