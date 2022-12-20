"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonLabel = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var SkeletonText_1 = require("../SkeletonText/SkeletonText");
exports.SkeletonLabel = (0, styled_1.default)(SkeletonText_1.SkeletonText)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  width: ", ";\n  margin-bottom: ", "px;\n"], ["\n  width: ", ";\n  margin-bottom: ", "px;\n"])), function (_a) {
    var width = _a.width;
    return width;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xxs;
});
var templateObject_1;
