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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkeletonButtonList = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var SkeletonButton_1 = require("../SkeletonButton/SkeletonButton");
var js_utils_1 = require("@consus/js-utils");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  flex-wrap: wrap;\n\n"], ["\n  display: flex;\n  gap: ", "px;\n  flex-wrap: wrap;\n\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var SkeletonButtonList = function (_a) {
    var quantity = _a.quantity, _b = _a.width, width = _b === void 0 ? '100%' : _b, _c = _a.height, height = _c === void 0 ? '40px' : _c, _d = _a.className, className = _d === void 0 ? "" : _d, props = __rest(_a, ["quantity", "width", "height", "className"]);
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ className: className }, props, { children: (0, js_utils_1.range)(quantity, function () { return (0, jsx_runtime_1.jsx)(SkeletonButton_1.SkeletonButton, { width: width, height: height }, void 0); }) }), void 0));
};
exports.SkeletonButtonList = SkeletonButtonList;
var templateObject_1;
//# sourceMappingURL=SkeletonButtonList.js.map