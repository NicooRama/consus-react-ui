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
exports.ListItems = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
var styles = function (theme, spacing) { return (0, react_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  margin: 0;\n  padding: 0 0 0 24px;\n  display: flex;\n  flex-direction: column;\n  gap: ", "px;\n"], ["\n  margin: 0;\n  padding: 0 0 0 24px;\n  display: flex;\n  flex-direction: column;\n  gap: ", "px;\n"])), theme.spacing[spacing]); };
var UnorderedList = styled_1.default.ul(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  ", "\n"], ["\n  ", "\n"])), function (_a) {
    var theme = _a.theme, spacing = _a.spacing;
    return styles(theme, spacing);
});
var OrderedList = styled_1.default.ol(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  ", "\n"], ["\n  ", "\n"])), function (_a) {
    var theme = _a.theme, spacing = _a.spacing;
    return styles(theme, spacing);
});
var ListItems = function (_a) {
    var children = _a.children, _b = _a.tag, tag = _b === void 0 ? 'ul' : _b, _c = _a.spacing, spacing = _c === void 0 ? 'xxs' : _c, props = __rest(_a, ["children", "tag", "spacing"]);
    var theme = (0, react_1.useTheme)();
    var innerProps = __assign({ spacing: spacing, theme: theme }, props);
    if (tag === 'ul') {
        return (0, jsx_runtime_1.jsx)(UnorderedList, __assign({}, innerProps, { children: children }), void 0);
    }
    return (0, jsx_runtime_1.jsx)(OrderedList, __assign({}, innerProps, { children: children }), void 0);
};
exports.ListItems = ListItems;
var templateObject_1, templateObject_2, templateObject_3;
