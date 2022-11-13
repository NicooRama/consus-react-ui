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
exports.RadioButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var styles = function (theme) {
    var boxSize = theme.font.size.xxs;
    return ({
        gap: theme.spacing.xs,
        '&.radio': {
            fontSize: theme.font.size.sm,
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            '.box': {
                borderRadius: (boxSize + 2) * 2,
                boxShadow: "0 0 0 1px ".concat(theme.colors.inputs.border),
                border: "2px solid white",
                position: 'relative',
                width: boxSize + 2,
                height: boxSize + 2,
                backgroundColor: 'white',
                flexShrink: 0
            },
            '&.checked .box': {
                backgroundColor: theme.colors.primary.normal,
            },
            '.icon': {
                borderRadius: 0.5,
                position: 'absolute',
                left: 0,
                top: 0,
                width: boxSize - 4,
                height: boxSize - 4,
                cursor: 'pointer',
                path: {
                    fill: theme.colors.primary.normal,
                },
            },
            '&.disabled .icon': {
                cursor: 'default',
                path: {
                    fill: theme.colors.primary.normal,
                },
            },
        }
    });
};
var RadioButton = function (_a) {
    var children = _a.children, checked = _a.checked, onCheck = _a.onCheck, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["children", "checked", "onCheck", "className"]);
    return ((0, jsx_runtime_1.jsxs)(ButtonWrapper_1.ButtonWrapper, __assign({ css: styles, type: "button", className: "radio ".concat(className, " ").concat(checked ? 'checked' : ''), onClick: onCheck }, props, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ className: "box" }, { children: (0, jsx_runtime_1.jsx)("div", { className: "icon" }, void 0) }), void 0), children] }), void 0));
};
exports.RadioButton = RadioButton;
exports.RadioButton.propTypes = {
    children: prop_types_1.default.node,
    checked: prop_types_1.default.bool.isRequired,
    onCheck: prop_types_1.default.func.isRequired,
    className: prop_types_1.default.string,
};
