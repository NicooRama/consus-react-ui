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
exports.ProgressBar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var utils_1 = require("../../utils");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  height: 8px;\n  background-color: ", ";\n  border-radius: 16px;\n"], ["\n  height: 8px;\n  background-color: ", ";\n  border-radius: 16px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.colors.gray.lightest;
});
var Filler = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  height: 100%;\n  width: ", "%;\n  background-color: ", ";\n  border-radius: inherit;\n  text-align: right;\n"], ["\n  height: 100%;\n  width: ", "%;\n  background-color: ", ";\n  border-radius: inherit;\n  text-align: right;\n"])), function (_a) {
    var completed = _a.completed;
    return completed;
}, function (_a) {
    var theme = _a.theme, color = _a.color;
    return (0, utils_1.getIn)(theme.colors, color);
});
var ProgressBar = function (_a) {
    var color = _a.color, completed = _a.completed, props = __rest(_a, ["color", "completed"]);
    return (0, jsx_runtime_1.jsx)(Container, __assign({}, props, { theme: props.theme }, { children: (0, jsx_runtime_1.jsx)(Filler, { completed: completed <= 100 ? completed : 100, color: color, theme: props.theme }, void 0) }), void 0);
};
exports.ProgressBar = ProgressBar;
var templateObject_1, templateObject_2;
