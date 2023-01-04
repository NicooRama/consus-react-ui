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
exports.CardListSkeleton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var SkeletonPagination_1 = require("../SkeletonPagination/SkeletonPagination");
var SkeletonCard_1 = require("../SkeletonCard/SkeletonCard");
var react_1 = require("@emotion/react");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n"], ["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var CardListSkeleton = function (_a) {
    var _b = _a.quantity, quantity = _b === void 0 ? 7 : _b, _c = _a.cardHeight, cardHeight = _c === void 0 ? '100px' : _c, props = __rest(_a, ["quantity", "cardHeight"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, props, { children: [Array.from(Array(quantity).keys()).map(function (index) { return (0, jsx_runtime_1.jsx)(SkeletonCard_1.SkeletonCard, { theme: theme, height: cardHeight }, "card".concat(index)); }), (0, jsx_runtime_1.jsx)(SkeletonPagination_1.SkeletonPagination, {}, void 0)] }), void 0));
};
exports.CardListSkeleton = CardListSkeleton;
var templateObject_1;
