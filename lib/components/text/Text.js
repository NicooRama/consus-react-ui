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
exports.Text = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var utils_1 = require("../../utils");
var react_1 = require("react");
var styles = function (size, weight, color) { return function (theme) {
    var normalizedColor = color === 'fade' || color === 'solid' ? "typographic.".concat(color) : color;
    return ({
        margin: 0,
        fontSize: theme.font.size[size],
        fontWeight: theme.font.weight[weight],
        color: (0, utils_1.getIn)(theme.colors, normalizedColor),
    });
}; };
exports.Text = (0, react_1.forwardRef)(function (_a) {
    var _b = _a.tag, Tag = _b === void 0 ? "p" : _b, _c = _a.size, size = _c === void 0 ? "sm" : _c, _d = _a.weight, weight = _d === void 0 ? 'regular' : _d, _e = _a.color, color = _e === void 0 ? "solid" : _e, children = _a.children, className = _a.className, ref = _a.ref, props = __rest(_a, ["tag", "size", "weight", "color", "children", "className", "ref"]);
    console.log(ref);
    return (0, jsx_runtime_1.jsx)(Tag, __assign({ css: styles(size, weight, color), className: className }, props, { ref: ref }, { children: children }), void 0);
});
