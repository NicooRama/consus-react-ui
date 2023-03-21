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
exports.NotFound = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var not_found_jpg_1 = __importDefault(require("./not-found.jpg"));
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var IconButton_1 = require("../icon-button/IconButton");
var Text_1 = require("../text/Text");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: grid;\n  grid-template-columns: 1fr;\n  place-items: center;\n\n  p {\n    text-align: center;\n  }\n\n  img {\n    mix-blend-mode: darken;\n  }\n"], ["\n  display: grid;\n  grid-template-columns: 1fr;\n  place-items: center;\n\n  p {\n    text-align: center;\n  }\n\n  img {\n    mix-blend-mode: darken;\n  }\n"])));
var NotFound = function (_a) {
    var message = _a.message, _b = _a.illustration, illustration = _b === void 0 ? not_found_jpg_1.default : _b, _c = _a.buttonText, buttonText = _c === void 0 ? 'Volver atras' : _c, _d = _a.showButton, showButton = _d === void 0 ? true : _d, onClick = _a.onClick, props = __rest(_a, ["message", "illustration", "buttonText", "showButton", "onClick"]);
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({}, props, { children: [(0, jsx_runtime_1.jsx)("img", { src: illustration, alt: 'No encontrado' }, void 0), (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'xlg' }, { children: message }), void 0), showButton && (0, jsx_runtime_1.jsx)(IconButton_1.IconButton, __assign({ onClick: onClick, icon: free_solid_svg_icons_1.faArrowLeft }, { children: buttonText }), void 0)] }), void 0));
};
exports.NotFound = NotFound;
var templateObject_1;
