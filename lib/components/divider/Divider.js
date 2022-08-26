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
exports.HorizontalDivider = exports.VerticalDivider = exports.Divider = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var utils_1 = require("../../utils");
var styled_1 = __importDefault(require("@emotion/styled"));
var Container = styled_1.default.div(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  ", "\n"], ["\n  ", "\n"])), function (_a) {
    var theme = _a.theme, orientation = _a.orientation, color = _a.color;
    return orientation === 'horizontal' ? (0, react_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n                    border-bottom: 1px solid ", ";\n                    width: 100%;\n                  "], ["\n                    border-bottom: 1px solid ", ";\n                    width: 100%;\n                  "])), (0, utils_1.getIn)(theme.colors, color)) : (0, react_1.css)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n                    border-left: 1px solid ", ";\n                    height: auto;\n                  "], ["\n                    border-left: 1px solid ", ";\n                    height: auto;\n                  "])), (0, utils_1.getIn)(theme.colors, color));
});
var Divider = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.color, color = _c === void 0 ? 'border' : _c, _d = _a.orientation, orientation = _d === void 0 ? 'horizontal' : _d, props = __rest(_a, ["className", "color", "orientation"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ theme: theme, color: color, orientation: orientation, className: className }, props), void 0));
};
exports.Divider = Divider;
var VerticalDivider = function (props) { return (0, jsx_runtime_1.jsx)(exports.Divider, __assign({ orientation: 'vertical' }, props), void 0); };
exports.VerticalDivider = VerticalDivider;
var HorizontalDivider = function (props) { return (0, jsx_runtime_1.jsx)(exports.Divider, __assign({ orientation: 'horizontal' }, props), void 0); };
exports.HorizontalDivider = HorizontalDivider;
var templateObject_1, templateObject_2, templateObject_3;
