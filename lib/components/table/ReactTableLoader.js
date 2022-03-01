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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReactTableLoader = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Loader_1 = require("../loader/Loader");
var ReactTableLoaderWrapper = function (props) {
    return (0, jsx_runtime_1.jsx)("div", __assign({ style: {
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'rgb(255, 255, 255, 0.8)'
        } }, { children: props.children }), void 0);
};
var ReactTableLoader = function (_a) {
    var loading = _a.loading, _b = _a.component, component = _b === void 0 ? (0, jsx_runtime_1.jsx)(Loader_1.Loader, {}, void 0) : _b;
    return (loading && (0, jsx_runtime_1.jsx)(ReactTableLoaderWrapper, { children: component }, void 0));
};
exports.ReactTableLoader = ReactTableLoader;
exports.ReactTableLoader.propTypes = {
    loading: prop_types_1.default.bool
};
//# sourceMappingURL=ReactTableLoader.js.map