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
exports.FormFrame = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var prop_types_1 = __importDefault(require("prop-types"));
var utils_1 = require("../../utils");
var Card_1 = require("../card/Card");
var Icon_1 = require("../icon/Icon");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  position: relative;\n  padding-top: 40px;\n"], ["\n  position: relative;\n  padding-top: 40px;\n"])));
var StyledCard = (0, styled_1.default)(Card_1.Card)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  &.form-frame-card {\n    width: auto;\n    max-width: 425px;\n    display: block;\n    margin: 0 auto;\n    padding-top: calc(30px + ", "px);\n  }\n"], ["\n  &.form-frame-card {\n    width: auto;\n    max-width: 425px;\n    display: block;\n    margin: 0 auto;\n    padding-top: calc(30px + ", "px);\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.md;
});
var CircleIconContainer = styled_1.default.div(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  display: flex;\n  z-index: 1;\n  justify-content: center;\n  border: ", ";\n  border-radius: 80px;\n  position: absolute;\n  top: 0;\n  left: calc(50% - 40px);\n  background-color: white;\n  height: 80px;\n  width: 80px;\n  min-width: 80px;\n\n  svg {\n    align-self: center;\n\n    path {\n      fill: ", ";\n    }\n  }\n"], ["\n  display: flex;\n  z-index: 1;\n  justify-content: center;\n  border: ", ";\n  border-radius: 80px;\n  position: absolute;\n  top: 0;\n  left: calc(50% - 40px);\n  background-color: white;\n  height: 80px;\n  width: 80px;\n  min-width: 80px;\n\n  svg {\n    align-self: center;\n\n    path {\n      fill: ", ";\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.border;
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, utils_1.getIn)(theme.colors, color);
});
var FormFrame = function (_a) {
    var icon = _a.icon, _b = _a.color, color = _b === void 0 ? 'primary.normal' : _b, children = _a.children, _c = _a.className, className = _c === void 0 ? "" : _c, props = __rest(_a, ["icon", "color", "children", "className"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ className: className, theme: theme }, props, { children: [(0, jsx_runtime_1.jsx)(CircleIconContainer, __assign({ className: 'circle-icon', color: color, theme: theme }, { children: (0, jsx_runtime_1.jsx)(Icon_1.Icon, { "data-testid": 'icon', icon: icon, height: 40, width: 40 }, void 0) }), void 0), (0, jsx_runtime_1.jsx)(StyledCard, __assign({ className: 'form-frame-card', theme: theme }, { children: children }), void 0)] }), void 0));
};
exports.FormFrame = FormFrame;
exports.FormFrame.propTypes = {
    children: prop_types_1.default.node.isRequired,
    icon: prop_types_1.default.object.isRequired,
    color: prop_types_1.default.string,
    className: prop_types_1.default.string,
};
var templateObject_1, templateObject_2, templateObject_3;
