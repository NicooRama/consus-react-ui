"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sidebar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var TopSidebar_1 = require("./TopSidebar");
var LeftSidebar_1 = require("./LeftSidebar");
var Sidebar = function (_a) {
    var sections = _a.sections, topButtons = _a.topButtons, active = _a.active, isLoggedIn = _a.isLoggedIn, signInText = _a.signInText, signInLink = _a.signInLink, signUpLink = _a.signUpLink, signUpText = _a.signUpText, logoutText = _a.logoutText, logoutLink = _a.logoutLink, props = __rest(_a, ["sections", "topButtons", "active", "isLoggedIn", "signInText", "signInLink", "signUpLink", "signUpText", "logoutText", "logoutLink"]);
    return ((0, jsx_runtime_1.jsxs)("div", __assign({}, props, { children: [(0, jsx_runtime_1.jsx)(TopSidebar_1.TopSidebar, { isLoggedIn: isLoggedIn, topButtons: topButtons, signInLink: signInLink, signInText: signInText, signUpLink: signUpLink, signUpText: signUpText, logoutText: logoutText, logoutLink: logoutLink }, void 0), (0, jsx_runtime_1.jsx)(LeftSidebar_1.LeftSidebar, { sections: sections, active: active }, void 0)] }), void 0));
};
exports.Sidebar = Sidebar;
