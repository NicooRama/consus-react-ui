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
exports.Tag = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var polished_1 = require("polished");
var utils_1 = require("../../utils");
var styles = function (color) {
    if (color === void 0) { color = 'primary.normal'; }
    return function (theme) { return ({
        backgroundColor: (0, utils_1.getIn)(theme.colors, color),
        color: 'white',
        borderRadius: 4,
        fontSize: 14,
        padding: "".concat(theme.spacing.xs, "px ").concat(theme.spacing.xs, "px"),
        border: 0,
        '&:focus': {
            outline: 'none',
            boxShadow: "0 0 0 0.15rem ".concat((0, polished_1.lighten)(0.2, (0, utils_1.getIn)(theme.colors, color))),
        },
        '&:last-of-type': {
            marginRight: 0
        },
        '&.clickeable': {
            transitionDuration: '0.2s',
            cursor: 'pointer',
            '&:hover': {
                backgroundColor: (0, polished_1.darken)(0.1, (0, utils_1.getIn)(theme.colors, color)),
            }
        },
        '&.active': {
            backgroundColor: (0, polished_1.darken)(0.1, (0, utils_1.getIn)(theme.colors, color)),
        }
    }); };
};
var Tag = function (_a) {
    var _b = _a.color, color = _b === void 0 ? 'tag' : _b, children = _a.children, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.active, active = _d === void 0 ? false : _d, onClick = _a.onClick, props = __rest(_a, ["color", "children", "className", "active", "onClick"]);
    className = "tag ".concat(className, " ").concat(!!onClick ? 'clickeable' : ' ', " ").concat(active ? 'active' : '');
    var handleClick = !!onClick ? onClick : function () { };
    return (0, jsx_runtime_1.jsx)("button", __assign({ type: 'button', css: styles(color), className: className, onClick: handleClick }, props, { children: children }), void 0);
};
exports.Tag = Tag;
