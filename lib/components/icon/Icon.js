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
exports.Icon = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_1 = require("@emotion/react");
var utils_1 = require("../../utils");
var styles = function (color, fill) { return (function (theme) { return ({
    path: {
        fill: fill || (0, utils_1.getIn)(theme.colors, color)
    }
}); }); };
var Icon = function (_a) {
    var icon = _a.icon, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.width, width = _c === void 0 ? 20 : _c, _d = _a.height, height = _d === void 0 ? 20 : _d, title = _a.title, _e = _a.color, color = _e === void 0 ? 'primary.normal' : _e, props = __rest(_a, ["icon", "className", "width", "height", "title", "color"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)("svg", __assign({ css: styles(color, icon === null || icon === void 0 ? void 0 : icon.fill), className: className, width: width, height: height, stroke: (0, utils_1.getIn)(theme.colors, color) }, icon, props, { children: [(0, jsx_runtime_1.jsx)("path", { d: icon.path }, void 0), (0, jsx_runtime_1.jsx)("title", { children: title }, void 0)] }), void 0));
};
exports.Icon = Icon;
exports.Icon.propTypes = {
    icon: prop_types_1.default.shape({
        path: prop_types_1.default.string,
        viewBox: prop_types_1.default.string,
    }).isRequired,
    color: prop_types_1.default.string,
    width: prop_types_1.default.number,
    height: prop_types_1.default.number,
    className: prop_types_1.default.string,
    onClick: prop_types_1.default.func,
};
