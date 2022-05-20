"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonCard = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var skeleton_animations_1 = require("../skeleton.animations");
exports.SkeletonCard = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  ", ";\n  padding: ", "px;\n  border-radius: ", "px;\n  border: 1px solid;\n  box-shadow: 0 0 3px 0 ", ";\n  height: ", "; \n"], ["\n  ", ";\n  padding: ", "px;\n  border-radius: ", "px;\n  border: 1px solid;\n  box-shadow: 0 0 3px 0 ", ";\n  height: ", "; \n"])), skeleton_animations_1.skeletonBorderAnimation, function (_a) {
    var theme = _a.theme;
    return theme.spacing.md;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.boxShadow;
}, function (_a) {
    var _b = _a.height, height = _b === void 0 ? 'auto' : _b;
    return height;
});
var templateObject_1;
//# sourceMappingURL=SkeletonCard.js.map