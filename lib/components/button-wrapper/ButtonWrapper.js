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
exports.ButtonWrapper = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function () { return ({
    padding: 0,
    border: 'none',
    backgroundColor: 'transparent',
    outline: 'none',
    cursor: 'pointer',
    '&.inherit': {
        width: '100%',
        textAlign: 'inherit',
    }
}); };
var ButtonWrapper = function (_a) {
    var children = _a.children, onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.inherit, inherit = _c === void 0 ? false : _c, buttonRef = _a.buttonRef, props = __rest(_a, ["children", "onClick", "className", "inherit", "buttonRef"]);
    return ((0, jsx_runtime_1.jsx)("button", __assign({ css: styles, onClick: onClick, className: "".concat(className, " ").concat(inherit ? 'inherit' : ''), ref: buttonRef, type: 'button' }, props, { children: children }), void 0));
};
exports.ButtonWrapper = ButtonWrapper;
exports.ButtonWrapper.propTypes = {
    children: prop_types_1.default.node.isRequired,
    onClick: prop_types_1.default.func.isRequired,
    inherit: prop_types_1.default.bool,
    className: prop_types_1.default.string,
};
