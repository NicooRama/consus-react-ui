"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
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
exports.OptionSelector = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("react");
var styled_1 = __importDefault(require("@emotion/styled"));
var js_utils_1 = require("@consus/js-utils");
var Button_1 = require("../button/Button");
var react_2 = require("@emotion/react");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  height: fit-content;\n  flex-direction: row;\n"], ["\n  display: flex;\n  gap: ", "px;\n  height: fit-content;\n  flex-direction: row;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var OptionSelector = function (_a) {
    var _b = _a.options, options = _b === void 0 ? [] : _b, selected = _a.selected, _c = _a.onChange, onChange = _c === void 0 ? function () { } : _c, comparator = _a.comparator, render = _a.render, props = __rest(_a, ["options", "selected", "onChange", "comparator", "render"]);
    var _d = (0, react_1.useState)(selected), innerSelected = _d[0], setInnerSelected = _d[1];
    var theme = (0, react_2.useTheme)();
    comparator = comparator || (function (option) { return innerSelected === option; });
    (0, react_1.useEffect)(function () {
        setInnerSelected(selected);
    }, [selected]);
    render = (0, js_utils_1.normalizeDisplay)(render);
    var handleChange = function (optionSelected) {
        var newOptionSelected;
        if (optionSelected === innerSelected) {
            newOptionSelected = null;
        }
        else {
            newOptionSelected = optionSelected;
        }
        setInnerSelected(newOptionSelected);
        onChange(newOptionSelected);
    };
    return ((0, jsx_runtime_1.jsx)(Container, __assign({}, props, { theme: theme }, { children: options.map(function (option, index) { return ((0, jsx_runtime_1.jsx)(Button_1.Button, __assign({ onClick: function () { return handleChange(option); }, active: comparator(option), variant: 'secondary', type: 'button' }, { children: render(option) }), index)); }) }), void 0));
};
exports.OptionSelector = OptionSelector;
var templateObject_1;
