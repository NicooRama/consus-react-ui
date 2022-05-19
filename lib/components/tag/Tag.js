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
exports.Tag = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var polished_1 = require("polished");
var styles = function (theme) { return ({
    backgroundColor: theme.colors.primary,
    color: 'white',
    borderRadius: 4,
    fontSize: 14,
    padding: "".concat(theme.spacing.xs, "px ").concat(theme.spacing.xs, "px"),
    border: 0,
    '&:focus': {
        outline: 'none',
        boxShadow: "0 0 0 0.15rem ".concat((0, polished_1.lighten)(0.2, theme.colors.primary)),
    },
    '&:last-of-type': {
        marginRight: 0
    },
    '&.clickeable': {
        transitionDuration: '0.2s',
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: theme.colors.strong,
        }
    },
    '&.active': {
        backgroundColor: theme.colors.strong,
    }
}); };
var Tag = function (_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.active, active = _c === void 0 ? false : _c, onClick = _a.onClick, props = __rest(_a, ["children", "className", "active", "onClick"]);
    className = "tag ".concat(className, " ").concat(!!onClick ? 'clickeable' : ' ', " ").concat(active ? 'active' : '');
    var handleClick = !!onClick ? onClick : function () { };
    return (0, jsx_runtime_1.jsx)("button", __assign({ type: 'button', css: styles, className: className, onClick: handleClick }, props, { children: children }), void 0);
};
exports.Tag = Tag;
exports.Tag.propTypes = {
    className: prop_types_1.default.string,
    children: prop_types_1.default.any,
    active: prop_types_1.default.bool,
    onClick: prop_types_1.default.func,
};
//# sourceMappingURL=Tag.js.map