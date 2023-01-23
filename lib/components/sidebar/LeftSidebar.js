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
exports.LeftSidebar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_router_dom_1 = require("react-router-dom");
var Text_1 = require("../text/Text");
var Icon_1 = require("../icon/Icon");
var Divider_1 = require("../divider/Divider");
var HamburgerButton_1 = require("./HamburgerButton");
var SidebarContext_1 = require("./SidebarContext");
var backgroundColor = function (theme) { return theme.colors.sidebar.background.normal; };
var activeBackgroundColor = function (theme) { return theme.colors.sidebar.background.active; };
var activeTextColor = function (theme) { return theme.colors.sidebar.text.active; };
var textColor = function (theme) { return theme.colors.sidebar.text.normal; };
var textHover = function (theme) { return theme.colors.sidebar.text.hover; };
var backgroundHover = function (theme) { return theme.colors.sidebar.background.hover; };
var backgroundPressed = function (theme) { return theme.colors.sidebar.background.pressed; };
var SectionDivider = (0, styled_1.default)(Divider_1.Divider)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  &.section-divider {\n    border-color: ", ";\n  }\n"], ["\n  &.section-divider {\n    border-color: ", ";\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return backgroundHover(theme);
});
var Section = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  flex-direction: column;\n  padding-top: ", "px;\n  padding-bottom: ", "px;\n"], ["\n  display: flex;\n  gap: ", "px;\n  flex-direction: column;\n  padding-top: ", "px;\n  padding-bottom: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xxs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var SectionTitle = (0, styled_1.default)(Text_1.Text)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  &.section-title {\n    color: ", "\n  }\n\n  padding-left: ", "px;\n  padding-right: ", "px;\n  padding-top: ", "px;\n  padding-bottom: ", "px;\n\n"], ["\n  &.section-title {\n    color: ", "\n  }\n\n  padding-left: ", "px;\n  padding-right: ", "px;\n  padding-top: ", "px;\n  padding-bottom: ", "px;\n\n"])), function (_a) {
    var theme = _a.theme;
    return textColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var SidebarLink = (0, styled_1.default)(react_router_dom_1.Link)(templateObject_5 || (templateObject_5 = __makeTemplateObject(["\n  display: flex;\n  text-decoration: none;\n  color: ", ";\n  align-items: center;\n  gap: ", "px;\n  padding: ", "px;\n  border-radius: ", "px;\n  min-width: 120px;\n\n  ", "\n  &:active {\n    background-color: ", ";\n  }\n\n  &:hover {\n    transition-duration: 0.2s;\n    background-color: ", ";\n\n    .sidebar-icon {\n      path {\n        fill: ", ";\n      }\n    }\n\n    .button-label {\n      color: ", ";\n    }\n  }\n"], ["\n  display: flex;\n  text-decoration: none;\n  color: ", ";\n  align-items: center;\n  gap: ", "px;\n  padding: ", "px;\n  border-radius: ", "px;\n  min-width: 120px;\n\n  ", "\n  &:active {\n    background-color: ", ";\n  }\n\n  &:hover {\n    transition-duration: 0.2s;\n    background-color: ", ";\n\n    .sidebar-icon {\n      path {\n        fill: ", ";\n      }\n    }\n\n    .button-label {\n      color: ", ";\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return textColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme, active = _a.active;
    return active && (0, react_1.css)(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n    background-color: ", ";\n\n    .button-label {\n      color: ", " !important;\n    }\n\n    .sidebar-icon {\n      path {\n        fill: ", ";\n      }\n    }\n  "], ["\n    background-color: ", ";\n\n    .button-label {\n      color: ", " !important;\n    }\n\n    .sidebar-icon {\n      path {\n        fill: ", ";\n      }\n    }\n  "])), activeBackgroundColor(theme), activeTextColor(theme), activeTextColor(theme));
}, function (_a) {
    var theme = _a.theme;
    return backgroundPressed(theme);
}, function (_a) {
    var theme = _a.theme;
    return backgroundHover(theme);
}, function (_a) {
    var theme = _a.theme;
    return textHover(theme);
}, function (_a) {
    var theme = _a.theme;
    return textHover(theme);
});
var ButtonLabel = (0, styled_1.default)(Text_1.Text)(templateObject_6 || (templateObject_6 = __makeTemplateObject(["\n  &.button-label {\n    color: ", ";\n  }\n"], ["\n  &.button-label {\n    color: ", ";\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return textColor(theme);
});
var StyledIcon = (0, styled_1.default)(Icon_1.Icon)(templateObject_7 || (templateObject_7 = __makeTemplateObject(["\n  &.sidebar-icon {\n    path {\n      fill: ", "\n    }\n  }\n"], ["\n  &.sidebar-icon {\n    path {\n      fill: ", "\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return textColor(theme);
});
var Nav = styled_1.default.nav(templateObject_8 || (templateObject_8 = __makeTemplateObject(["\n  width: ", ";\n  opacity: 1;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n"], ["\n  width: ", ";\n  opacity: 1;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n"])), function (_a) {
    var open = _a.open;
    return open ? '100%' : 'auto';
});
var Overlay = styled_1.default.div(templateObject_9 || (templateObject_9 = __makeTemplateObject(["\n  background-color: rgba(0, 0, 0, 0.4);\n  width: 100%;\n  height: 100%;\n  position: ", ";\n  top: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 21;\n"], ["\n  background-color: rgba(0, 0, 0, 0.4);\n  width: 100%;\n  height: 100%;\n  position: ", ";\n  top: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 21;\n"])), function (_a) {
    var open = _a.open;
    return open ? 'fixed' : 'absolute';
});
var Content = styled_1.default.div(templateObject_10 || (templateObject_10 = __makeTemplateObject(["\n  position: fixed;\n  z-index: 22;\n  background-color: ", ";\n  overflow-y: auto;\n  height: 100%;\n  width: 0;\n  transition-duration: 0.25s;\n\n  &.open {\n    width: 200px;\n    padding-top: ", "px;\n    padding-left: ", "px;\n    padding-right: ", "px;\n    border-right: 1px solid ", ";\n  }\n\n  ::-webkit-scrollbar {\n    width: 4px;\n    height: 4px\n  }\n\n  ::-webkit-scrollbar-track {\n    box-shadow: none;\n    border-radius: ", "px;\n  }\n\n  ::-webkit-scrollbar-thumb {\n    background: ", ";\n    border-radius: ", "px;\n  }\n\n  ::-webkit-scrollbar-thumb:hover {\n    background: ", ";\n  }\n"], ["\n  position: fixed;\n  z-index: 22;\n  background-color: ", ";\n  overflow-y: auto;\n  height: 100%;\n  width: 0;\n  transition-duration: 0.25s;\n\n  &.open {\n    width: 200px;\n    padding-top: ", "px;\n    padding-left: ", "px;\n    padding-right: ", "px;\n    border-right: 1px solid ", ";\n  }\n\n  ::-webkit-scrollbar {\n    width: 4px;\n    height: 4px\n  }\n\n  ::-webkit-scrollbar-track {\n    box-shadow: none;\n    border-radius: ", "px;\n  }\n\n  ::-webkit-scrollbar-thumb {\n    background: ", ";\n    border-radius: ", "px;\n  }\n\n  ::-webkit-scrollbar-thumb:hover {\n    background: ", ";\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return backgroundColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return backgroundHover(theme);
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return textColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return activeTextColor(theme);
});
var LeftSidebar = function (_a) {
    var sections = _a.sections, active = _a.active, props = __rest(_a, ["sections", "active"]);
    var theme = (0, react_1.useTheme)();
    var _b = (0, SidebarContext_1.useSidebar)(), opened = _b.opened, close = _b.close;
    return ((0, jsx_runtime_1.jsxs)(Nav, __assign({ theme: theme, open: opened }, props, { children: [(0, jsx_runtime_1.jsxs)(Content, __assign({ theme: theme, className: opened ? 'open' : '' }, { children: [(0, jsx_runtime_1.jsx)(HamburgerButton_1.HamburgerButton, { onClick: close }, void 0), sections.filter(function (section) { return section.buttons.length > 0; })
                        .map(function (section, i) { return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)(Section, __assign({ theme: theme }, { children: [section.title &&
                                        (0, jsx_runtime_1.jsx)(SectionTitle, __assign({ className: 'section-title', theme: theme, size: 'xxs', weight: 'semiBold' }, { children: section.title }), void 0), section.buttons.map(function (button) { return ((0, jsx_runtime_1.jsxs)(SidebarLink, __assign({ to: button.to, theme: theme, active: button.id === active }, { children: [(0, jsx_runtime_1.jsx)(StyledIcon, { icon: button.icon, width: 16, height: 16, theme: theme, className: 'sidebar-icon' }, void 0), (0, jsx_runtime_1.jsx)(ButtonLabel, __assign({ size: 'xs', theme: theme, className: 'button-label' }, { children: button.label }), void 0)] }), button.id)); })] }), void 0), i !== sections.length - 1 && (0, jsx_runtime_1.jsx)(SectionDivider, { className: 'section-divider', theme: theme }, void 0)] }, section.title || "section-".concat(i))); })] }), void 0), (0, jsx_runtime_1.jsx)(Overlay, { onClick: close, open: opened }, void 0)] }), void 0));
};
exports.LeftSidebar = LeftSidebar;
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5, templateObject_6, templateObject_7, templateObject_8, templateObject_9, templateObject_10;
