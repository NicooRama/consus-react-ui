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
exports.PasswordInput = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var ToggleButton_1 = require("../../icon-button/ToggleButton");
var common_1 = require("../../../styles/common");
var useToggle_1 = require("../../hooks/useToggle");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var react_1 = require("@emotion/react");
var BaseInput_1 = require("../BaseInput");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  position: relative;\n\n  .password-input {\n    padding-right: 45px;\n  }\n"], ["\n  position: relative;\n\n  .password-input {\n    padding-right: 45px;\n  }\n"])));
var SwitchMaskButton = (0, styled_1.default)(ToggleButton_1.ToggleButton)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  position: absolute;\n  padding: ", "px ", "px;\n  right: 0;\n  top: 0;\n\n  width: fit-content;\n\n  ", " {\n    width: fit-content;\n  }\n"], ["\n  position: absolute;\n  padding: ", "px ", "px;\n  right: 0;\n  top: 0;\n\n  width: fit-content;\n\n  ", " {\n    width: fit-content;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 1;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, common_1.mobileMediaQuery);
var PasswordInput = function (_a) {
    var _b = _a.initialHidden, initialHidden = _b === void 0 ? true : _b, props = __rest(_a, ["initialHidden"]);
    var _c = (0, useToggle_1.useToggle)(initialHidden), enabled = _c[0], toggle = _c[1].toggle;
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(BaseInput_1.BaseInput, __assign({}, props, { type: enabled ? 'password' : 'text', className: 'password-input' }), void 0), (0, jsx_runtime_1.jsx)(SwitchMaskButton, { enabled: enabled, enabledIcon: free_regular_svg_icons_1.faEyeSlash, disabledIcon: free_regular_svg_icons_1.faEye, onClick: toggle, color: 'gray.darkest', variant: 'tertiary', theme: theme }, void 0)] }), void 0));
};
exports.PasswordInput = PasswordInput;
var templateObject_1, templateObject_2;
