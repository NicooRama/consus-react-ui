"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsusGlobalStyles = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_1 = require("@emotion/react");
var toast_styles_1 = require("../toast/toast.styles");
var scrollbar_styles_1 = require("../scrollbar/scrollbar.styles");
var datePickerGlobalStyles_1 = require("../datepicker/datePickerGlobalStyles");
var typeahead_styles_1 = require("../input/typeahead/typeahead.styles");
var ConsusGlobalStyles = function () {
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(react_1.Global, { styles: toast_styles_1.toastGlobals }, void 0), (0, jsx_runtime_1.jsx)(react_1.Global, { styles: scrollbar_styles_1.scrollbarStyles }, void 0), (0, jsx_runtime_1.jsx)(react_1.Global, { styles: datePickerGlobalStyles_1.datePickerGlobalStyles }, void 0), (0, jsx_runtime_1.jsx)(react_1.Global, { styles: typeahead_styles_1.typeaheadStyles }, void 0)] }, void 0));
};
exports.ConsusGlobalStyles = ConsusGlobalStyles;
exports.ConsusGlobalStyles.propTypes = {
    className: prop_types_1.default.string,
};
//# sourceMappingURL=ConsusGlobalStyles.js.map