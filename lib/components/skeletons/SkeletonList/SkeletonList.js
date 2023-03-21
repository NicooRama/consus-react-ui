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
exports.SkeletonList = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var SkeletonPagination_1 = require("../SkeletonPagination/SkeletonPagination");
var SkeletonCardList_1 = require("../SkeletonCardList/SkeletonCardList");
var SkeletonInput_1 = require("../SkeletonInput/SkeletonInput");
var react_1 = require("@emotion/react");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n  overflow: auto;\n  max-width: 100%;\n"], ["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n  overflow: auto;\n  max-width: 100%;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var SkeletonList = function (_a) {
    var _b = _a.cardQuantity, cardQuantity = _b === void 0 ? 8 : _b, cardWidth = _a.cardWidth, _c = _a.showPagination, showPagination = _c === void 0 ? true : _c, _d = _a.showInput, showInput = _d === void 0 ? false : _d, props = __rest(_a, ["cardQuantity", "cardWidth", "showPagination", "showInput"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, props, { children: [showInput && (0, jsx_runtime_1.jsx)(SkeletonInput_1.SkeletonInput, { theme: theme }, void 0), (0, jsx_runtime_1.jsx)(SkeletonCardList_1.SkeletonCardList, { quantity: cardQuantity, cardHeight: cardWidth, theme: theme }, void 0), showPagination && (0, jsx_runtime_1.jsx)(SkeletonPagination_1.SkeletonPagination, { theme: theme }, void 0)] }), void 0));
};
exports.SkeletonList = SkeletonList;
var templateObject_1;
