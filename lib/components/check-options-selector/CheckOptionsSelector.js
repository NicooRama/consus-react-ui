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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckOptionsSelector = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Checkbox_1 = require("../checkbox/Checkbox");
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var common_1 = require("../../styles/common");
var styles = function (theme) {
    var _a;
    return ({
        display: 'flex',
        gap: theme.spacing.xs,
        flexWrap: 'wrap',
        '.checkbox': (_a = {
                color: 'black',
                render: 'inline-flex',
                border: theme.border,
                borderRadius: theme.borderRadius,
                padding: '10.5px 16px 10.5px 10px',
                '&:focus': {
                    borderColor: theme.colors.primary.normal,
                }
            },
            _a[common_1.mobileMediaQuery] = {
                width: '100%',
            },
            _a)
    });
};
var CheckOptionsSelector = function (_a) {
    var options = _a.options, _b = _a.selecteds, selecteds = _b === void 0 ? [] : _b, comparator = _a.comparator, render = _a.render, onChange = _a.onChange, _c = _a.className, className = _c === void 0 ? "" : _c, children = _a.children;
    var _d = (0, react_1.useState)(selecteds), innerSelecteds = _d[0], setInnerSelecteds = _d[1];
    comparator = comparator || (function (option) { return (function (selected) { return selected === option; }); });
    (0, react_1.useEffect)(function () {
        setInnerSelecteds(selecteds);
    }, [JSON.stringify(selecteds)]);
    var handleChange = function (selected, i) {
        var updatedSelecteds = __spreadArray([], innerSelecteds, true);
        var option = options[i];
        if (selected) {
            updatedSelecteds.push(option);
        }
        else {
            updatedSelecteds.splice(updatedSelecteds.findIndex(function (u) { return u === option; }), 1);
        }
        setInnerSelecteds(updatedSelecteds);
        onChange(updatedSelecteds);
    };
    render = (0, js_utils_1.normalizeDisplay)(render);
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: className }, { children: [options.map(function (option, i) { return ((0, jsx_runtime_1.jsx)(Checkbox_1.Checkbox, __assign({ className: 'checkbox', checked: innerSelecteds.some(comparator(option)), handleLabelClick: true, onChange: function (selected) { return handleChange(selected, i); }, "data-testid": "checkbox" }, { children: render(option) }), i)); }), !!children && children] }), void 0));
};
exports.CheckOptionsSelector = CheckOptionsSelector;
exports.CheckOptionsSelector.propTypes = {
    className: prop_types_1.default.string,
    onChange: prop_types_1.default.func.isRequired,
    options: prop_types_1.default.array.isRequired,
    render: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.func]),
    selecteds: prop_types_1.default.array,
};
