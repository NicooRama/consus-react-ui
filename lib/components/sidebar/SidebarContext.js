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
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSidebar = exports.SidebarProvider = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("react");
var SidebarContext = (0, react_1.createContext)({
    opened: false,
    close: function () { },
    open: function () { },
});
var SidebarProvider = function (_a) {
    var children = _a.children;
    var _b = (0, react_1.useState)(false), opened = _b[0], setOpened = _b[1];
    var close = function () {
        setOpened(false);
    };
    var open = function () {
        setOpened(true);
    };
    return (0, jsx_runtime_1.jsx)(SidebarContext.Provider, __assign({ value: { opened: opened, close: close, open: open } }, { children: children }), void 0);
};
exports.SidebarProvider = SidebarProvider;
var useSidebar = function () { return (0, react_1.useContext)(SidebarContext); };
exports.useSidebar = useSidebar;
