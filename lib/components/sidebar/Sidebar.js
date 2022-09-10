"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sidebar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var TopSidebar_1 = require("./TopSidebar");
var LeftSidebar_1 = require("./LeftSidebar");
var Sidebar = function (_a) {
    var sections = _a.sections, topButtons = _a.topButtons, active = _a.active, isLoggedIn = _a.isLoggedIn, signInText = _a.signInText, signInLink = _a.signInLink, signUpLink = _a.signUpLink, signUpText = _a.signUpText, logoutText = _a.logoutText, logoutLink = _a.logoutLink;
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(TopSidebar_1.TopSidebar, { isLoggedIn: isLoggedIn, topButtons: topButtons, signInLink: signInLink, signInText: signInText, signUpLink: signUpLink, signUpText: signUpText, logoutText: logoutText, logoutLink: logoutLink }, void 0), (0, jsx_runtime_1.jsx)(LeftSidebar_1.LeftSidebar, { sections: sections, active: active }, void 0)] }, void 0));
};
exports.Sidebar = Sidebar;
