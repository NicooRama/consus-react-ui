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
exports.Collapse = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_collapse_1 = require("react-collapse");
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var Text_1 = require("../text/Text");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_2 = require("@emotion/react");
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var TitleContainer = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  flex-direction: row;\n  gap: ", "px;\n  align-items: center;\n  cursor: pointer;\n"], ["\n  display: flex;\n  flex-direction: row;\n  gap: ", "px;\n  align-items: center;\n  cursor: pointer;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var ArrowIcon = (0, styled_1.default)(react_fontawesome_1.FontAwesomeIcon)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  margin-left: auto;\n"], ["\n  margin-left: auto;\n"])));
var Collapse = function (_a) {
    var Title = _a.title, _b = _a.titleProps, titleProps = _b === void 0 ? {} : _b, children = _a.children, _c = _a.initialOpen, initialOpen = _c === void 0 ? true : _c, _d = _a.showArrow, showArrow = _d === void 0 ? true : _d, _e = _a.className, className = _e === void 0 ? "" : _e, props = __rest(_a, ["title", "titleProps", "children", "initialOpen", "showArrow", "className"]);
    var _f = (0, react_1.useState)(initialOpen), isOpened = _f[0], setOpened = _f[1];
    var theme = (0, react_2.useTheme)();
    var renderTitle = (0, jsx_runtime_1.jsxs)(TitleContainer, __assign({ theme: theme }, { children: [js_utils_1.StrUtils.isString(Title) ? (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'md' }, titleProps, { children: Title }), void 0) : (0, jsx_runtime_1.jsx)(Title, {}, void 0), showArrow && (0, jsx_runtime_1.jsx)(ArrowIcon, { icon: isOpened ? free_solid_svg_icons_1.faAngleUp : free_solid_svg_icons_1.faAngleDown, size: "1x" }, void 0)] }), void 0);
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ className: className }, props, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ className: "collapse-title ".concat(isOpened ? 'opened' : 'closed'), role: 'button', onClick: function () { return setOpened(!isOpened); } }, { children: renderTitle }), void 0), (0, jsx_runtime_1.jsx)(react_collapse_1.Collapse, __assign({ isOpened: isOpened }, { children: children }), void 0)] }), void 0));
};
exports.Collapse = Collapse;
var templateObject_1, templateObject_2;
