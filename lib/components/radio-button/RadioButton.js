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
exports.RadioButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function (theme) { return ({
    '.radio': {
        fontSize: theme.font.size.sm,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        '.box': {
            borderRadius: 999,
            boxShadow: "0 0 0 1px ".concat(theme.colors.inputs.border),
            border: "2px solid white",
            position: 'relative',
            width: theme.font.size.sm,
            height: theme.font.size.sm,
            backgroundColor: 'white',
            marginRight: 10,
        },
        '&.checked .box': {
            backgroundColor: theme.colors.primary,
        },
        '.icon': {
            borderRadius: 0.5,
            position: 'absolute',
            left: 0,
            top: 0,
            width: theme.font.size.sm - 4,
            height: theme.font.size.sm - 4,
            cursor: 'pointer',
            path: {
                fill: theme.colors.primary,
            },
        },
        '&.disabled .icon': {
            cursor: 'default',
            path: {
                fill: theme.colors.primary,
            },
        },
    }
}); };
var RadioButton = function (_a) {
    var children = _a.children, checked = _a.checked, onCheck = _a.onCheck, _b = _a.className, className = _b === void 0 ? "" : _b;
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: className }, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ className: "radio ".concat(className, " ").concat(checked ? 'checked' : '') }, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ className: "box" }, { children: (0, jsx_runtime_1.jsx)("div", { className: "icon", onClick: onCheck, role: "button" }, void 0) }), void 0), children] }), void 0) }), void 0));
};
exports.RadioButton = RadioButton;
exports.RadioButton.propTypes = {
    children: prop_types_1.default.node,
    checked: prop_types_1.default.bool.isRequired,
    onCheck: prop_types_1.default.func.isRequired,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=RadioButton.js.map