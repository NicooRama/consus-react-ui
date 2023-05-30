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
exports.SkeletonInputWithLabel = exports.SkeletonInput = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var skeleton_animations_1 = require("../skeleton.animations");
var SkeletonLabel_1 = require("../SkeletonLabel/SkeletonLabel");
exports.SkeletonInput = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n    width: 100%;\n  ", ";\n  border-radius: ", "px;\n  height: 42px;\n"], ["\n    width: 100%;\n  ", ";\n  border-radius: ", "px;\n  height: 42px;\n"])), skeleton_animations_1.skeletonBackgroundAnimation, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
});
var SkeletonInputWithLabel = function (props) { return ((0, jsx_runtime_1.jsxs)("div", __assign({}, props, { children: [(0, jsx_runtime_1.jsx)(SkeletonLabel_1.SkeletonLabel, { width: props.labelWidth || '100%' }, void 0), (0, jsx_runtime_1.jsx)(exports.SkeletonInput, {}, void 0)] }), void 0)); };
exports.SkeletonInputWithLabel = SkeletonInputWithLabel;
var templateObject_1;
