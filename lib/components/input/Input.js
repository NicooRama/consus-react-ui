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
exports.Input = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var types_1 = require("../../types");
var styles = function (size) { return function (theme) { return ({
    maxWidth: "-webkit-fill-available",
    width: '100%',
    padding: theme.spacing[size],
    border: theme.border,
    borderColor: theme.colors.inputs.border,
    borderRadius: theme.inputs.borderRadius,
    lineHeight: 0,
}); }; };
var Input = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.onFocus, onFocus = _c === void 0 ? function () {
    } : _c, _d = _a.onChange, onChange = _d === void 0 ? function () {
    } : _d, onTextChange = _a.onTextChange, _e = _a.selectOnFocus, selectOnFocus = _e === void 0 ? true : _e, _f = _a.size, size = _f === void 0 ? 'sm' : _f, _g = _a.tag, Tag = _g === void 0 ? 'input' : _g, inputRef = _a.inputRef, props = __rest(_a, ["className", "onFocus", "onChange", "onTextChange", "selectOnFocus", "size", "tag", "inputRef"]);
    var handleFocus = function (e) {
        var target = e.target;
        if (selectOnFocus) {
            target.select();
        }
        onFocus();
    };
    var handleChange = function (e) {
        var target = e.target;
        if (onTextChange) {
            onTextChange(target.value);
            return;
        }
        onChange(e);
    };
    return ((0, jsx_runtime_1.jsx)(Tag, __assign({ css: styles(size), ref: inputRef, onFocus: handleFocus, onChange: handleChange, className: className }, props), void 0));
};
exports.Input = Input;
exports.Input.propTypes = {
    selectOnFocus: prop_types_1.default.bool,
    size: prop_types_1.default.oneOf(types_1.Spacings),
    onFocus: prop_types_1.default.func,
    onChange: prop_types_1.default.func,
    onTextChange: prop_types_1.default.func,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=Input.js.map