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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaletteChooser = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var Text_1 = require("../text/Text");
var ColorSquare = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  width: 50px;\n  height: 50px;\n  background-color: ", ";\n  border-radius: 4px;\n  box-shadow: inset 0px 1px 3px #8080806e;;\n"], ["\n  width: 50px;\n  height: 50px;\n  background-color: ", ";\n  border-radius: 4px;\n  box-shadow: inset 0px 1px 3px #8080806e;;\n"])), function (_a) {
    var color = _a.color;
    return color;
});
var Container = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  display: flex;\n  gap: 16px;\n"], ["\n  display: flex;\n  gap: 16px;\n"])));
var ColorSquareContainer = styled_1.default.div(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n"], ["\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n"])));
var PaletteChooser = function (props) {
    var keys = ['color900',
        'color800',
        'color700',
        'color600',
        'color500',
        'color400',
        'color300',
        'color200',
        'color100',
    ];
    return ((0, jsx_runtime_1.jsx)(Container, { children: keys.map(function (key) { return ((0, jsx_runtime_1.jsxs)(ColorSquareContainer, { children: [(0, jsx_runtime_1.jsx)(ColorSquare, { color: props[key] }, void 0), (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'sm' }, { children: key.substring(key.length - 3) }), void 0)] }, void 0)); }) }, void 0));
};
exports.PaletteChooser = PaletteChooser;
var templateObject_1, templateObject_2, templateObject_3;
