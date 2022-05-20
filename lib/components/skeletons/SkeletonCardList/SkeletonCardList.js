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
exports.SkeletonCardList = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var js_utils_1 = require("@consus/js-utils");
var SkeletonSquareCard_1 = require("../SkeletonSquareCard/SkeletonSquareCard");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n"], ["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var SkeletonCardList = function (_a) {
    var quantity = _a.quantity, cardHeight = _a.cardHeight, props = __rest(_a, ["quantity", "cardHeight"]);
    return ((0, jsx_runtime_1.jsx)(Container, __assign({}, props, { children: (0, js_utils_1.range)(quantity, function () { return (0, jsx_runtime_1.jsx)(SkeletonSquareCard_1.SkeletonSquareCard, { height: cardHeight }, void 0); }) }), void 0));
};
exports.SkeletonCardList = SkeletonCardList;
var templateObject_1;
//# sourceMappingURL=SkeletonCardList.js.map