"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonPagination = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var skeleton_animations_1 = require("../skeleton.animations");
exports.SkeletonPagination = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  ", ";\n  width: 350px;\n  height: 30px;\n"], ["\n  ", ";\n  width: 350px;\n  height: 30px;\n"])), skeleton_animations_1.skeletonBackgroundAnimation);
var templateObject_1;
//# sourceMappingURL=SkeletonPagination.js.map