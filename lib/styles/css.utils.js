"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swiperScrollBar = exports.discreetScrollBar = exports.cssScrollBar = exports.cssHorizontalScroll = void 0;
var react_1 = require("@emotion/react");
var polished_1 = require("polished");
var common_1 = require("./common");
exports.cssHorizontalScroll = (0, react_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  overflow-x: auto;\n  white-space: nowrap;\n\n  ", " {\n    ::-webkit-scrollbar-track {\n      display: none;\n    }\n\n    &::-webkit-scrollbar {\n      display: none;\n    }\n\n    &::-webkit-scrollbar-thumb {\n      display: none;\n    }\n\n    scrollbar-width: none;\n    padding-bottom: 0;\n  }\n"], ["\n  overflow-x: auto;\n  white-space: nowrap;\n\n  ", " {\n    ::-webkit-scrollbar-track {\n      display: none;\n    }\n\n    &::-webkit-scrollbar {\n      display: none;\n    }\n\n    &::-webkit-scrollbar-thumb {\n      display: none;\n    }\n\n    scrollbar-width: none;\n    padding-bottom: 0;\n  }\n"])), common_1.mobileMediaQuery);
var cssScrollBar = function (_a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.size, size = _c === void 0 ? '8px' : _c, _d = _b.radius, radius = _d === void 0 ? '5px' : _d, _e = _b.color, color = _e === void 0 ? 'orange' : _e, _f = _b.boxShadow, boxShadow = _f === void 0 ? 'inset 0 0 3px grey' : _f;
    return ((0, react_1.css)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n      &::-webkit-scrollbar {\n        width: ", ";\n        height: ", ";\n      }\n\n      &::-webkit-scrollbar-track {\n        box-shadow: ", ";\n        border-radius: ", "\n      }\n\n      &::-webkit-scrollbar-thumb {\n        background: ", ";\n        border-radius: ", "\n      }\n\n      &::-webkit-scrollbar-thumb:hover {\n        background: ", "\n      }\n    "], ["\n      &::-webkit-scrollbar {\n        width: ", ";\n        height: ", ";\n      }\n\n      &::-webkit-scrollbar-track {\n        box-shadow: ", ";\n        border-radius: ", "\n      }\n\n      &::-webkit-scrollbar-thumb {\n        background: ", ";\n        border-radius: ", "\n      }\n\n      &::-webkit-scrollbar-thumb:hover {\n        background: ", "\n      }\n    "])), size, size, boxShadow, radius, color, radius, (0, polished_1.darken)(0.1, color)));
};
exports.cssScrollBar = cssScrollBar;
var discreetScrollBar = function (theme) { return (0, exports.cssScrollBar)({
    size: '6px',
    boxShadow: 'none',
    color: theme.colors.gray.dark,
}); };
exports.discreetScrollBar = discreetScrollBar;
var swiperScrollBar = function (theme) { return (0, react_1.css)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  ", ";\n  ", ";\n  padding-bottom: ", "px;\n  \n  ", " {\n    padding-bottom: 0;\n  }\n"], ["\n  ", ";\n  ", ";\n  padding-bottom: ", "px;\n  \n  ", " {\n    padding-bottom: 0;\n  }\n"])), exports.cssHorizontalScroll, (0, exports.discreetScrollBar)(theme), theme.spacing.xxs, common_1.mobileMediaQuery); };
exports.swiperScrollBar = swiperScrollBar;
var templateObject_1, templateObject_2, templateObject_3;
