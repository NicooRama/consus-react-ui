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
exports.PopoverHeader = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styled_1 = __importDefault(require("@emotion/styled"));
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var react_1 = require("@emotion/react");
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n    border-top: 1px solid ", ";\n    border-left: 1px solid ", ";\n    border-right: 1px solid ", ";\n    border-top-right-radius: ", "px;\n    border-top-left-radius: ", "px;\n    padding: ", "px;\n    font-size: ", "px;\n    background-color: ", ";\n    display: flex;\n"], ["\n    border-top: 1px solid ", ";\n    border-left: 1px solid ", ";\n    border-right: 1px solid ", ";\n    border-top-right-radius: ", "px;\n    border-top-left-radius: ", "px;\n    padding: ", "px;\n    font-size: ", "px;\n    background-color: ", ";\n    display: flex;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.colors.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.primary;
});
var StyledButtonWrapper = (0, styled_1.default)(ButtonWrapper_1.ButtonWrapper)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n    margin-left: auto;\n"], ["\n    margin-left: auto;\n"])));
var PopoverHeader = function (_a) {
    var children = _a.children, onClose = _a.onClose;
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)("span", { children: children }, void 0), (0, jsx_runtime_1.jsx)(StyledButtonWrapper, __assign({ onClick: onClose }, { children: (0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, { icon: free_solid_svg_icons_1.faTimes }, void 0) }), void 0)] }), void 0));
};
exports.PopoverHeader = PopoverHeader;
exports.PopoverHeader.propTypes = {
    children: prop_types_1.default.node.isRequired,
};
var templateObject_1, templateObject_2;
//# sourceMappingURL=PopoverHeader.js.map