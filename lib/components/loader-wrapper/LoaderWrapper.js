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
exports.LoaderWrapper = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Loader_1 = require("../loader/Loader");
var styles = function (theme) { return ({
    '&.center': {
        margin: '0 auto'
    }
}); };
var LoaderWrapper = function (_a) {
    var loading = _a.loading, children = _a.children, _b = _a.size, size = _b === void 0 ? 36 : _b, _c = _a.center, center = _c === void 0 ? false : _c, _d = _a.centerLoader, centerLoader = _d === void 0 ? false : _d, _e = _a.centerWrapper, centerWrapper = _e === void 0 ? false : _e, _f = _a.className, className = _f === void 0 ? "" : _f, props = __rest(_a, ["loading", "children", "size", "center", "centerLoader", "centerWrapper", "className"]);
    if (center) {
        centerLoader = true;
        centerWrapper = true;
    }
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: "".concat(centerWrapper ? 'center' : '', " ").concat(className) }, props, { children: loading ? (0, jsx_runtime_1.jsx)(Loader_1.Loader, { size: size, center: centerLoader }, void 0) : children }), void 0));
};
exports.LoaderWrapper = LoaderWrapper;
exports.LoaderWrapper.propTypes = {
    loading: prop_types_1.default.bool.isRequired,
    children: prop_types_1.default.node.isRequired,
    size: prop_types_1.default.number,
    center: prop_types_1.default.bool,
    className: prop_types_1.default.string,
};
