"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.skeletonBorderAnimation = exports.skeletonBackgroundAnimation = exports.borderSkeletonLoading = exports.skeletonBackgroundLoading = void 0;
var react_1 = require("@emotion/react");
exports.skeletonBackgroundLoading = (0, react_1.keyframes)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  0% {\n    background-color: hsl(200, 20%, 70%);\n  }\n  100% {\n    background-color: hsl(200, 20%, 95%);\n  }\n"], ["\n  0% {\n    background-color: hsl(200, 20%, 70%);\n  }\n  100% {\n    background-color: hsl(200, 20%, 95%);\n  }\n"])));
exports.borderSkeletonLoading = (0, react_1.keyframes)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  0% {\n    border-color: hsl(200, 20%, 70%);\n  }\n  100% {\n    border-color: hsl(200, 20%, 95%);\n  }\n"], ["\n  0% {\n    border-color: hsl(200, 20%, 70%);\n  }\n  100% {\n    border-color: hsl(200, 20%, 95%);\n  }\n"])));
exports.skeletonBackgroundAnimation = (0, react_1.css)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  opacity: 0.7;\n  animation: ", " 1s linear infinite alternate;\n"], ["\n  opacity: 0.7;\n  animation: ", " 1s linear infinite alternate;\n"])), exports.skeletonBackgroundLoading);
exports.skeletonBorderAnimation = (0, react_1.css)(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n  opacity: 0.7;\n  animation: ", " 1s linear infinite alternate;\n"], ["\n  opacity: 0.7;\n  animation: ", " 1s linear infinite alternate;\n"])), exports.borderSkeletonLoading);
var templateObject_1, templateObject_2, templateObject_3, templateObject_4;
//# sourceMappingURL=skeleton.animations.js.map