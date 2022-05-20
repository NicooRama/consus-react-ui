"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonText = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var skeleton_animations_1 = require("../skeleton.animations");
exports.SkeletonText = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  ", ";\n  width: ", ";\n  height: ", "px;\n  border-radius: ", "px;\n"], ["\n  ", ";\n  width: ", ";\n  height: ", "px;\n  border-radius: ", "px;\n"])), skeleton_animations_1.skeletonBackgroundAnimation, function (_a) {
    var _b = _a.width, width = _b === void 0 ? '100%' : _b;
    return width;
}, function (_a) {
    var theme = _a.theme, _b = _a.size, size = _b === void 0 ? 'sm' : _b;
    return theme.font.size[size] + 3;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
});
var templateObject_1;
//# sourceMappingURL=SkeletonText.js.map