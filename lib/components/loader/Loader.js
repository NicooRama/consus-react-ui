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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Loader = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function (theme) { return ({
    '.loader': {
        border: '4px solid rgba(0, 0, 0, 0.1)',
        borderRadius: "50%",
        borderLeftColor: theme.colors.primary.normal,
        animation: "spin 1s ease infinite",
        "@keyframes spin": {
            "0%": {
                transform: "rotate(0deg)"
            },
            "100%": {
                transform: "rotate(360deg)"
            }
        }
    },
    '&.center': {
        width: "100%",
        display: "flex",
        justifyContent: "center"
    }
}); };
var Loader = function (_a) {
    var _b = _a.size, size = _b === void 0 ? 36 : _b, _c = _a.center, center = _c === void 0 ? true : _c, _d = _a.className, className = _d === void 0 ? "" : _d, props = __rest(_a, ["size", "center", "className"]);
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: "".concat(className, " ").concat(center ? 'center' : '') }, props, { children: (0, jsx_runtime_1.jsx)("div", { className: 'loader', style: { width: size, height: size } }, void 0) }), void 0));
};
exports.Loader = Loader;
exports.Loader.propTypes = {
    size: prop_types_1.default.number,
    center: prop_types_1.default.bool,
    className: prop_types_1.default.string,
};
