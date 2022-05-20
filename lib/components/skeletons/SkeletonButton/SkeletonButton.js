"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonButton = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var skeleton_animations_1 = require("../skeleton.animations");
exports.SkeletonButton = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  width: ", ";\n  ", ";\n  border-radius: ", "px;\n  height: ", ";\n"], ["\n  width: ", ";\n  ", ";\n  border-radius: ", "px;\n  height: ", ";\n"])), function (_a) {
    var _b = _a.width, width = _b === void 0 ? '100%' : _b;
    return width;
}, skeleton_animations_1.skeletonBackgroundAnimation, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var _b = _a.height, height = _b === void 0 ? '40px' : _b;
    return height;
});
var templateObject_1;
//# sourceMappingURL=SkeletonButton.js.map