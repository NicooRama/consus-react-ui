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
exports.NewEntityCard = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var Card_1 = require("../card/Card");
var PlusButton_1 = require("../icon-button/PlusButton");
var Text_1 = require("../text/Text");
var Content = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n  text-align: center;\n  justify-items: center;\n\n  p {\n    color: ", ";\n  }\n\n  button {\n    width: fit-content;\n  }\n"], ["\n  display: grid;\n  grid-template-columns: 1fr;\n  grid-gap: ", "px;\n  text-align: center;\n  justify-items: center;\n\n  p {\n    color: ", ";\n  }\n\n  button {\n    width: fit-content;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.typographic.fade;
});
var NewEntityCard = function (_a) {
    var description = _a.description, onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["description", "onClick", "className"]);
    return ((0, jsx_runtime_1.jsx)(Card_1.Card, __assign({ className: className }, props, { children: (0, jsx_runtime_1.jsxs)(Content, __assign({ theme: props.theme }, { children: [(0, jsx_runtime_1.jsxs)(Text_1.Text, __assign({ size: 'sm' }, { children: [" ", description, " "] }), void 0), (0, jsx_runtime_1.jsx)(PlusButton_1.PlusButton, { circle: true, type: "button", variant: 'secondary', onClick: onClick }, void 0)] }), void 0) }), void 0));
};
exports.NewEntityCard = NewEntityCard;
var templateObject_1;
