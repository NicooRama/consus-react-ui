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
exports.EditButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var IconButton_1 = require("./IconButton");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var StyledIconButton = (0, styled_1.default)(IconButton_1.IconButton)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  &.circle:not(&.with-children):not(&.mini) {\n    padding-left: ", "px;\n    padding-right: ", "px;\n  }\n\n  &.mini {\n    padding: ", ";\n  }\n"], ["\n  &.circle:not(&.with-children):not(&.mini) {\n    padding-left: ", "px;\n    padding-right: ", "px;\n  }\n\n  &.mini {\n    padding: ", ";\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 2;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 2;
}, function (_a) {
    var theme = _a.theme;
    return "".concat(theme.spacing.xxs, "px ").concat(theme.spacing.xxs - 0.75, "px");
});
var EditButton = function (_a) {
    var children = _a.children, onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["children", "onClick", "className"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(StyledIconButton, __assign({ theme: theme, icon: free_regular_svg_icons_1.faEdit, color: 'warn.normal', onClick: onClick, className: className }, props, { children: children }), void 0));
};
exports.EditButton = EditButton;
exports.EditButton.propTypes = {
    className: prop_types_1.default.string,
};
var templateObject_1;
