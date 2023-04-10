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
exports.TopSidebar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var HamburgerButton_1 = require("./HamburgerButton");
var SidebarContext_1 = require("./SidebarContext");
var react_router_dom_1 = require("react-router-dom");
var Text_1 = require("../text/Text");
var Icon_1 = require("../icon/Icon");
var icons_1 = require("../icon/icons");
var IconButton_1 = require("../icon-button/IconButton");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n  background-color: ", ";\n  padding: ", "px;\n  padding-right: ", "px;\n  position: fixed;\n  width: fill-available;\n  z-index: 20;\n"], ["\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n  background-color: ", ";\n  padding: ", "px;\n  padding-right: ", "px;\n  position: fixed;\n  width: fill-available;\n  z-index: 20;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.sidebar.background.normal;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs + theme.spacing.sm;
});
var Dummy = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  height: 60px;\n"], ["\n  height: 60px;\n"])));
var textColor = function (theme) { return theme.colors.bar.text.normal; };
var textHover = function (theme) { return theme.colors.bar.text.hover; };
var backgroundHover = function (theme) { return theme.colors.bar.background.hover; };
var backgroundPressed = function (theme) { return theme.colors.bar.background.pressed; };
var BarLink = (0, styled_1.default)(react_router_dom_1.Link)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  text-decoration: none;\n  padding: ", "px;\n  border: 1px solid ", ";\n  border-radius: ", "px;\n\n  .link-label {\n    color: ", ";\n  }\n\n  .link-icon {\n    path {\n      fill: ", ";\n    }\n  }\n\n  &:active {\n    background-color: ", ";\n  }\n\n  &:hover {\n    background-color: ", ";\n    border-color: ", ";\n\n    .link-label {\n      color: ", ";\n    }\n\n    .link-icon {\n      path {\n        fill: ", ";\n      }\n    }\n  }\n"], ["\n  display: flex;\n  gap: ", "px;\n  text-decoration: none;\n  padding: ", "px;\n  border: 1px solid ", ";\n  border-radius: ", "px;\n\n  .link-label {\n    color: ", ";\n  }\n\n  .link-icon {\n    path {\n      fill: ", ";\n    }\n  }\n\n  &:active {\n    background-color: ", ";\n  }\n\n  &:hover {\n    background-color: ", ";\n    border-color: ", ";\n\n    .link-label {\n      color: ", ";\n    }\n\n    .link-icon {\n      path {\n        fill: ", ";\n      }\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return textColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return textColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return textColor(theme);
}, function (_a) {
    var theme = _a.theme;
    return backgroundPressed(theme);
}, function (_a) {
    var theme = _a.theme;
    return backgroundHover(theme);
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
var ButtonsContainer = styled_1.default.div(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n  margin-left: auto;\n  display: flex;\n  gap: ", "px;\n"], ["\n  margin-left: auto;\n  display: flex;\n  gap: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var TopSidebar = function (_a) {
    var topButtons = _a.topButtons, _b = _a.isLoggedIn, isLoggedIn = _b === void 0 ? false : _b, _c = _a.signInText, signInText = _c === void 0 ? 'Acceder' : _c, _d = _a.signUpText, signUpText = _d === void 0 ? 'Registrarse' : _d, _e = _a.logoutText, logoutText = _e === void 0 ? 'Salir' : _e, _f = _a.signInLink, signInLink = _f === void 0 ? '/sign-in' : _f, _g = _a.signUpLink, signUpLink = _g === void 0 ? '/sign-up' : _g, _h = _a.logoutLink, logoutLink = _h === void 0 ? '/logout' : _h, props = __rest(_a, ["topButtons", "isLoggedIn", "signInText", "signUpText", "logoutText", "signInLink", "signUpLink", "logoutLink"]);
    var theme = (0, react_1.useTheme)();
    var open = (0, SidebarContext_1.useSidebar)().open;
    topButtons = topButtons || (!isLoggedIn ? [
        {
            id: 'signIn',
            label: signInText || 'Acceder',
            to: signInLink,
            icon: icons_1.icons.user,
        },
        {
            id: 'signUp',
            label: signUpText || 'Registrarse',
            to: signUpLink,
            icon: icons_1.icons.signUp,
        },
    ] : [
        {
            id: 'logout',
            label: logoutText || 'Salir',
            to: logoutLink,
            icon: icons_1.icons.logout,
        },
    ]);
    var openLink = function (link) {
        window.open(link, '_blank');
    };
    var onMiddleClick = function (link) { return function (event) {
        if (event.nativeEvent.button === 1) {
            openLink(link);
        }
    }; };
    return ((0, jsx_runtime_1.jsxs)("div", __assign({}, props, { children: [(0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(HamburgerButton_1.HamburgerButton, { onClick: open }, void 0), (0, jsx_runtime_1.jsx)(ButtonsContainer, __assign({ theme: theme }, { children: topButtons.map(function (button) {
                            return (button.type === 'button' ? (0, jsx_runtime_1.jsx)(IconButton_1.IconButton, __assign({ icon: button.icon, onClick: function () { return openLink(button.to); }, onMouseDown: onMiddleClick(button.to) }, { children: button.label }), void 0) :
                                (0, jsx_runtime_1.jsxs)(BarLink, __assign({ to: button.to, theme: theme }, { children: [(0, jsx_runtime_1.jsx)(Icon_1.Icon, { icon: button.icon, width: 16, height: 16, className: 'link-icon', theme: theme }, void 0), (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'xs', theme: theme, className: 'link-label' }, { children: button.label }), void 0)] }), button.id));
                        }) }), void 0)] }), void 0), (0, jsx_runtime_1.jsx)(Dummy, {}, void 0)] }), void 0));
};
exports.TopSidebar = TopSidebar;
var templateObject_1, templateObject_2, templateObject_3, templateObject_4;
