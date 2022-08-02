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
exports.Divider = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var utils_1 = require("../../utils");
var styles = function (color) { return function (theme) { return ({
    borderBottom: "1px solid ".concat(color ? (0, utils_1.getIn)(theme.colors, color) : theme.colors.border),
    width: '100%'
}); }; };
var Divider = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, color = _a.color, props = __rest(_a, ["className", "color"]);
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles(color), className: className }, props), void 0));
};
exports.Divider = Divider;
