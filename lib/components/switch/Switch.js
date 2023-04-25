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
exports.Switch = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var rc_switch_1 = __importDefault(require("rc-switch"));
var react_1 = require("@emotion/react");
var switchPrefixCls = 'rc-switch';
var duration = '0.3s';
var rcSwitchOn = (0, react_1.keyframes)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  0% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.25);\n  }\n  100% {\n    transform: scale(1.1);\n  }\n"], ["\n  0% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.25);\n  }\n  100% {\n    transform: scale(1.1);\n  }\n"])));
var rcSwitchOff = (0, react_1.keyframes)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  0% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n  }\n"], ["\n  0% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n  }\n"])));
var height = 42;
var Container = styled_1.default.div(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  .", " {\n    position: relative;\n    display: inline-block;\n    box-sizing: border-box;\n    width: ", "px;\n    height: ", "px;\n    line-height: 20px;\n    vertical-align: middle;\n    border-radius: 4px 4px;\n    border: 2px solid ", ";\n    background-color: transparent;\n    cursor: pointer;\n    transition: all ", " cubic-bezier(0.35, 0, 0.25, 1);\n    overflow: hidden;\n    padding: 1px ", "px;\n    \n    &-inner-checked,\n    &-inner-unchecked {\n      color: ", ";\n      font-size: ", "px;\n      font-weight: ", ";\n      position: absolute;\n      top: ", "px;\n      transition: left ", " cubic-bezier(0.35, 0, 0.25, 1);\n    }\n\n    &-inner-checked {\n      left: calc(6px - ", "px);\n    }\n\n    &-inner-unchecked {\n      left: 30px;\n    }\n\n    &:after {\n      position: absolute;\n      width: ", "px;\n      height: ", "px;\n      left: 8px;\n      top: ", "px;\n      border-radius: 4px;\n      background-color: ", ";\n      content: ' ';\n      cursor: pointer;\n      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.26);\n      transform: scale(1);\n      transition: left ", " cubic-bezier(0.35, 0, 0.25, 1);\n      animation-timing-function: cubic-bezier(0.35, 0, 0.25, 1);\n      animation-duration: ", ";\n      animation-name: ", ";\n    }\n\n    &:hover:after {\n      transform: scale(1.1);\n      animation-name: ", ";\n    }\n\n    &:focus {\n      box-shadow: 0 0 0 2px black;\n      outline: none;\n    }\n\n    &-checked {\n      .", "-inner-checked {\n        left: 6px;\n      }\n\n      .", "-inner-unchecked {\n        left: ", "px;\n      }\n\n      &:after {\n        left: ", "px;\n      }\n    }\n\n    &-disabled {\n      cursor: no-drop;\n      background: #ccc;\n      border-color: #ccc;\n\n      &:after {\n        background: #9e9e9e;\n        animation-name: none;\n        cursor: no-drop;\n      }\n\n      &:hover:after {\n        transform: scale(1);\n        animation-name: none;\n      }\n    }\n\n    &-label {\n      display: inline-block;\n      line-height: 20px;\n      font-size: 14px;\n      padding-left: 10px;\n      vertical-align: middle;\n      white-space: normal;\n      pointer-events: none;\n      user-select: text;\n    }\n  }\n\n"], ["\n  .", " {\n    position: relative;\n    display: inline-block;\n    box-sizing: border-box;\n    width: ", "px;\n    height: ", "px;\n    line-height: 20px;\n    vertical-align: middle;\n    border-radius: 4px 4px;\n    border: 2px solid ", ";\n    background-color: transparent;\n    cursor: pointer;\n    transition: all ", " cubic-bezier(0.35, 0, 0.25, 1);\n    overflow: hidden;\n    padding: 1px ", "px;\n    \n    &-inner-checked,\n    &-inner-unchecked {\n      color: ", ";\n      font-size: ", "px;\n      font-weight: ", ";\n      position: absolute;\n      top: ", "px;\n      transition: left ", " cubic-bezier(0.35, 0, 0.25, 1);\n    }\n\n    &-inner-checked {\n      left: calc(6px - ", "px);\n    }\n\n    &-inner-unchecked {\n      left: 30px;\n    }\n\n    &:after {\n      position: absolute;\n      width: ", "px;\n      height: ", "px;\n      left: 8px;\n      top: ", "px;\n      border-radius: 4px;\n      background-color: ", ";\n      content: ' ';\n      cursor: pointer;\n      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.26);\n      transform: scale(1);\n      transition: left ", " cubic-bezier(0.35, 0, 0.25, 1);\n      animation-timing-function: cubic-bezier(0.35, 0, 0.25, 1);\n      animation-duration: ", ";\n      animation-name: ", ";\n    }\n\n    &:hover:after {\n      transform: scale(1.1);\n      animation-name: ", ";\n    }\n\n    &:focus {\n      box-shadow: 0 0 0 2px black;\n      outline: none;\n    }\n\n    &-checked {\n      .", "-inner-checked {\n        left: 6px;\n      }\n\n      .", "-inner-unchecked {\n        left: ", "px;\n      }\n\n      &:after {\n        left: ", "px;\n      }\n    }\n\n    &-disabled {\n      cursor: no-drop;\n      background: #ccc;\n      border-color: #ccc;\n\n      &:after {\n        background: #9e9e9e;\n        animation-name: none;\n        cursor: no-drop;\n      }\n\n      &:hover:after {\n        transform: scale(1);\n        animation-name: none;\n      }\n    }\n\n    &-label {\n      display: inline-block;\n      line-height: 20px;\n      font-size: 14px;\n      padding-left: 10px;\n      vertical-align: middle;\n      white-space: normal;\n      pointer-events: none;\n      user-select: text;\n    }\n  }\n\n"])), switchPrefixCls, function (_a) {
    var width = _a.width;
    return width;
}, height, function (_a) {
    var theme = _a.theme;
    return theme.colors.primary.normal;
}, duration, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.primary.normal;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.weight.bold;
}, Math.abs(height - 32), duration, function (_a) {
    var width = _a.width;
    return width - 30;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.font.size.sm;
}, Math.abs(height - 32), function (_a) {
    var theme = _a.theme;
    return theme.colors.primary.normal;
}, duration, duration, rcSwitchOff, rcSwitchOn, switchPrefixCls, switchPrefixCls, function (_a) {
    var width = _a.width;
    return width;
}, function (_a) {
    var width = _a.width;
    return width - 28;
});
var Switch = function (_a) {
    var checked = _a.checked, onChange = _a.onChange, checkedText = _a.checkedText, unCheckedText = _a.unCheckedText, _b = _a.width, width = _b === void 0 ? 120 : _b, props = __rest(_a, ["checked", "onChange", "checkedText", "unCheckedText", "width"]);
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ width: width }, props, { children: (0, jsx_runtime_1.jsx)(rc_switch_1.default, __assign({ checked: checked, onChange: onChange, checkedChildren: checkedText, unCheckedChildren: unCheckedText }, props), void 0) }), void 0));
};
exports.Switch = Switch;
var templateObject_1, templateObject_2, templateObject_3;
