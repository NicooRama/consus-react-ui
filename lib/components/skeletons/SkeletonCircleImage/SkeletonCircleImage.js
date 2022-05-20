"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonCircleImage = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var skeleton_animations_1 = require("../skeleton.animations");
exports.SkeletonCircleImage = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  ", ";\n  width: ", "px;\n  height: ", "px;\n  min-width: ", "px;\n  min-height: ", "px;\n  border-radius: ", "px;\n"], ["\n  ", ";\n  width: ", "px;\n  height: ", "px;\n  min-width: ", "px;\n  min-height: ", "px;\n  border-radius: ", "px;\n"])), skeleton_animations_1.skeletonBackgroundAnimation, function (_a) {
    var size = _a.size;
    return size;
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
    var size = _a.size;
    return size * 2;
});
var templateObject_1;
//# sourceMappingURL=SkeletonCircleImage.js.map