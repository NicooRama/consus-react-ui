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
exports.RichInputControls = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var icons_1 = require("../../../icon/icons");
var RichInputControlButton_1 = require("./RichInputControlButton");
var BLOCK_TYPES = [
    { label: 'Encabezado 1', icon: icons_1.icons.h1, style: 'header-one' },
    { label: 'Encabezado 2', icon: icons_1.icons.h2, style: 'header-two' },
    { label: 'Encabezado 3', icon: icons_1.icons.h3, style: 'header-three' },
    { label: 'Encabezado 4', icon: icons_1.icons.h4, style: 'header-four' },
    { label: 'Encabezado 5', icon: icons_1.icons.h5, style: 'header-five' },
    { label: 'Encabezado 6', icon: icons_1.icons.h6, style: 'header-six' },
    { label: 'Cita', icon: icons_1.icons.quote, style: 'blockquote' },
    { label: 'Lista', icon: icons_1.icons.unorderedList, style: 'unordered-list-item' },
    { label: 'Lista ordenada', icon: icons_1.icons.orderedList, style: 'ordered-list-item' },
    { label: 'Bloque', icon: icons_1.icons.code, style: 'code-block' },
];
var INLINE_STYLES = [
    { label: 'Negrita', icon: icons_1.icons.bold, style: 'BOLD' },
    { label: 'Cursiva', icon: icons_1.icons.italic, style: 'ITALIC' },
    { label: 'Subrayado', icon: icons_1.icons.underline, style: 'UNDERLINE' },
];
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  font-size: ", "px;\n  user-select: none;\n  display: flex;\n  flex-wrap: wrap;\n  gap: ", "px;\n  flex-direction: row;\n  align-items: baseline;\n"], ["\n  font-size: ", "px;\n  user-select: none;\n  display: flex;\n  flex-wrap: wrap;\n  gap: ", "px;\n  flex-direction: row;\n  align-items: baseline;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.font.size.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var RichInputControls = function (_a) {
    var editorState = _a.editorState, onToggleBlockType = _a.onToggleBlockType, onToggleInlineStyle = _a.onToggleInlineStyle, props = __rest(_a, ["editorState", "onToggleBlockType", "onToggleInlineStyle"]);
    var theme = (0, react_1.useTheme)();
    var selection = editorState.getSelection();
    var blockType = editorState
        .getCurrentContent()
        .getBlockForKey(selection.getStartKey())
        .getType();
    var currentStyle = editorState.getCurrentInlineStyle();
    var handleToggle = function (style, onToggle) {
        return function (e) {
            e.preventDefault();
            onToggle(style);
        };
    };
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, props, { children: [BLOCK_TYPES.map(function (type) {
                return (0, jsx_runtime_1.jsx)(RichInputControlButton_1.RichInputControlButton, { theme: theme, label: type.label, icon: type.icon, active: type.style === blockType, onMouseDown: handleToggle(type.style, onToggleBlockType) }, type.label);
            }), INLINE_STYLES.map(function (type) {
                return (0, jsx_runtime_1.jsx)(RichInputControlButton_1.RichInputControlButton, { theme: theme, label: type.label, icon: type.icon, active: currentStyle.has(type.style), onMouseDown: handleToggle(type.style, onToggleInlineStyle) }, type.label);
            })] }), void 0));
};
exports.RichInputControls = RichInputControls;
var templateObject_1;
