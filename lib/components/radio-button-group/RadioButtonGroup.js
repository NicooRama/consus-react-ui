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
exports.RadioButtonGroup = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var RadioButton_1 = require("../radio-button/RadioButton");
var js_utils_1 = require("@consus/js-utils");
var common_1 = require("../../styles/common");
var styles = function (theme) {
    var _a;
    return ({
        display: 'flex',
        gap: theme.spacing.xs,
        flexWrap: 'wrap',
        '.radio-container': (_a = {
                color: 'black',
                border: theme.border,
                borderRadius: theme.borderRadius,
                paddingTop: theme.spacing.sm - 1.5,
                paddingBottom: theme.spacing.sm - 1.5,
                paddingLeft: theme.spacing.sm,
                paddingRight: theme.spacing.lg,
                '&:focus:not(.disabled)': {
                    borderColor: theme.colors.primary.normal,
                },
                '&.disabled': {
                    backgroundColor: theme.colors.inputs.disabled,
                    cursor: 'default'
                },
                '&.disabled:not(.checked)': {
                    '.box': {
                        backgroundColor: theme.colors.inputs.disabled,
                    }
                }
            },
            _a[common_1.mobileMediaQuery] = {
                width: '100%',
            },
            _a)
    });
};
var RadioButtonGroup = function (_a) {
    var options = _a.options, render = _a.render, onCheck = _a.onCheck, selected = _a.selected, comparator = _a.comparator, _b = _a.className, className = _b === void 0 ? "" : _b, disabled = _a.disabled, props = __rest(_a, ["options", "render", "onCheck", "selected", "comparator", "className", "disabled"]);
    render = (0, js_utils_1.normalizeDisplay)(render);
    comparator = comparator || (function (option) { return option === selected; });
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: className }, props, { children: options.map(function (option, index) { return ((0, jsx_runtime_1.jsx)(RadioButton_1.RadioButton, __assign({ onCheck: function () { return onCheck(option); }, checked: comparator(option), className: 'radio-container', disabled: disabled }, { children: render(option) }), index)); }) }), void 0));
};
exports.RadioButtonGroup = RadioButtonGroup;
