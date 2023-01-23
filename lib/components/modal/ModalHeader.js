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
exports.ModalHeader = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var icon_utils_1 = require("../icon/icon.utils");
var Icon_1 = require("../icon/Icon");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  flex-direction: row;\n  gap: 12px;\n  align-items: center;\n"], ["\n  display: flex;\n  flex-direction: row;\n  gap: 12px;\n  align-items: center;\n"])));
var StyledButtonWrapper = (0, styled_1.default)(ButtonWrapper_1.ButtonWrapper)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  margin-left: auto;\n"], ["\n  margin-left: auto;\n"])));
var ModalHeader = function (_a) {
    var onClose = _a.onClose, children = _a.children, props = __rest(_a, ["onClose", "children"]);
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({}, props, { children: [children, (0, jsx_runtime_1.jsx)(StyledButtonWrapper, __assign({ onClick: onClose }, { children: (0, jsx_runtime_1.jsx)(Icon_1.Icon, { icon: (0, icon_utils_1.fontAwesomeToIcon)(free_solid_svg_icons_1.faTimes), color: 'gray.darkest' }, void 0) }), void 0)] }), void 0));
};
exports.ModalHeader = ModalHeader;
var templateObject_1, templateObject_2;
