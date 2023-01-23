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
exports.Step = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_1 = require("@emotion/react");
var Text_1 = require("../text/Text");
var common_1 = require("../../styles/common");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: ", ";\n  position: relative;\n"], ["\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: ", ";\n  position: relative;\n"])), function (_a) {
    var alignment = _a.alignment;
    return alignment;
});
var Content = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  flex-direction: column;\n  align-items: center;\n"], ["\n  display: flex;\n  gap: ", "px;\n  flex-direction: column;\n  align-items: center;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xxs;
});
var circleSize = 40;
var NumberCircle = (0, styled_1.default)(Text_1.Text)(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n  background-color: ", ";\n  border-radius: ", "px;\n  height: ", "px;\n  width: ", "px;\n  display: flex;\n  place-items: center;\n  place-content: center;\n\n  ", "\n"], ["\n  background-color: ", ";\n  border-radius: ", "px;\n  height: ", "px;\n  width: ", "px;\n  display: flex;\n  place-items: center;\n  place-content: center;\n\n  ", "\n"])), function (_a) {
    var theme = _a.theme, status = _a.status;
    return (status === 'completed' || status === 'actual') ? theme.colors.primary.normal : theme.colors.inputs.disabled;
}, circleSize * 2, circleSize, circleSize, function (_a) {
    var clickeable = _a.clickeable;
    return clickeable && (0, react_1.css)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n            cursor: pointer;\n          "], ["\n            cursor: pointer;\n          "])));
});
var calculateBorderColor = function (theme, status, alignment, second) {
    if (alignment === 'end' && (status === 'actual' || status === 'completed')) {
        return theme.colors.primary.normal;
    }
    if (alignment === 'center') {
        if (status === 'completed') {
            return theme.colors.primary.normal;
        }
        else if (status === 'actual') {
            return second ? theme.colors.inputs.disabled : theme.colors.primary.normal;
        }
        return theme.colors.inputs.disabled;
    }
    if (alignment === 'start') {
        if (status === 'actual') {
            return theme.colors.inputs.disabled;
        }
        else {
            return theme.colors.primary.normal;
        }
    }
    return theme.colors.inputs.disabled;
};
var StepDivider = styled_1.default.div(templateObject_10 || (templateObject_10 = __makeTemplateObject(["\n  width: ", ";\n  height: 1px;\n\n  border-bottom: 1px solid ", ";\n\n  position: absolute;\n  top: 20px;\n  z-index: -1;\n\n  ", "\n\n  ", "\n\n  ", "\n\n  ", "\n  ", "\n"], ["\n  width: ", ";\n  height: 1px;\n\n  border-bottom: 1px solid ", ";\n\n  position: absolute;\n  top: 20px;\n  z-index: -1;\n\n  ", "\n\n  ", "\n\n  ", "\n\n  ", "\n  ", "\n"])), function (_a) {
    var alignment = _a.alignment, status = _a.status;
    return alignment === 'center' && status === 'actual' ? '50%' : '100%';
}, function (_a) {
    var theme = _a.theme, status = _a.status, alignment = _a.alignment, second = _a.second;
    return "".concat(calculateBorderColor(theme, status, alignment, second));
}, function (_a) {
    var theme = _a.theme, status = _a.status, alignment = _a.alignment, second = _a.second;
    return second && (0, react_1.css)(templateObject_5 || (templateObject_5 = __makeTemplateObject(["\n            border-bottom: 1px solid ", "\n          "], ["\n            border-bottom: 1px solid ", "\n          "])), calculateBorderColor(theme, status, alignment, second));
}, function (_a) {
    var alignment = _a.alignment, second = _a.second;
    return alignment === 'center' && !second && (0, react_1.css)(templateObject_6 || (templateObject_6 = __makeTemplateObject(["\n            margin-right: auto;\n            display: flex;\n            align-self: start;\n          "], ["\n            margin-right: auto;\n            display: flex;\n            align-self: start;\n          "])));
}, function (_a) {
    var alignment = _a.alignment, second = _a.second;
    return alignment === 'center' && second && (0, react_1.css)(templateObject_7 || (templateObject_7 = __makeTemplateObject(["\n            margin-left: auto;\n            display: flex;\n            align-self: end;\n          "], ["\n            margin-left: auto;\n            display: flex;\n            align-self: end;\n          "])));
}, function (_a) {
    var alignment = _a.alignment;
    return alignment === 'start' && (0, react_1.css)(templateObject_8 || (templateObject_8 = __makeTemplateObject(["\n            margin-left: ", "px;\n            width: calc(100% - ", "px);\n          "], ["\n            margin-left: ", "px;\n            width: calc(100% - ", "px);\n          "])), circleSize, circleSize);
}, function (_a) {
    var alignment = _a.alignment;
    return alignment === 'end' && (0, react_1.css)(templateObject_9 || (templateObject_9 = __makeTemplateObject(["\n            margin-right: ", "px;\n            width: calc(100% - ", "px);\n          "], ["\n            margin-right: ", "px;\n            width: calc(100% - ", "px);\n          "])), circleSize, circleSize);
});
var Title = (0, styled_1.default)(Text_1.Text)(templateObject_11 || (templateObject_11 = __makeTemplateObject(["\n  padding-left: ", "px;\n  padding-right: ", "px;\n  text-align: center;\n\n  ", " {\n    display: none;\n  }\n"], ["\n  padding-left: ", "px;\n  padding-right: ", "px;\n  text-align: center;\n\n  ", " {\n    display: none;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, common_1.mobileMediaQuery);
var Step = function (_a) {
    var title = _a.title, number = _a.number, alignment = _a.alignment, status = _a.status, onClick = _a.onClick, props = __rest(_a, ["title", "number", "alignment", "status", "onClick"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme, alignment: alignment }, props, { children: [(0, jsx_runtime_1.jsxs)(Content, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(NumberCircle, __assign({ theme: theme, size: 'md', weight: 'semiBold', status: status, onClick: onClick || (function () {
                        }), clickeable: !!onClick }, { children: number }), void 0), (0, jsx_runtime_1.jsx)(Title, __assign({ theme: theme, size: 'xs' }, { children: title }), void 0)] }), void 0), (0, jsx_runtime_1.jsx)(StepDivider, { theme: theme, alignment: alignment, status: status }, void 0), alignment === 'center' && status === 'actual' &&
                (0, jsx_runtime_1.jsx)(StepDivider, { theme: theme, alignment: alignment, status: status, second: true }, void 0)] }), void 0));
};
exports.Step = Step;
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5, templateObject_6, templateObject_7, templateObject_8, templateObject_9, templateObject_10, templateObject_11;
