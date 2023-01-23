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
exports.HeaderTitleCard = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Badge_1 = require("../badge/Badge");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var EditButton_1 = require("../icon-button/EditButton");
var Text_1 = require("../text/Text");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_1 = require("@emotion/react");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n  margin-bottom: ", "px;\n  \n  .active-badge {\n    margin-left: auto;\n  }\n"], ["\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n  margin-bottom: ", "px;\n  \n  .active-badge {\n    margin-left: auto;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xxs;
});
var TitleContainer = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n"], ["\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var HeaderTitleCard = function (_a) {
    var text = _a.text, active = _a.active, _b = _a.showEditButton, showEditButton = _b === void 0 ? true : _b, _c = _a.showBadge, showBadge = _c === void 0 ? true : _c, onEditClick = _a.onEditClick, _d = _a.className, className = _d === void 0 ? "" : _d, props = __rest(_a, ["text", "active", "showEditButton", "showBadge", "onEditClick", "className"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme, className: className }, props, { children: [(0, jsx_runtime_1.jsxs)(TitleContainer, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'lg', tag: 'h1', weight: "semiBold" }, { children: text }), void 0), showEditButton && (0, jsx_runtime_1.jsx)(EditButton_1.EditButton, { circle: true, mini: true, icon: free_regular_svg_icons_1.faEdit, onClick: onEditClick, variant: "secondary" }, void 0)] }), void 0), showBadge && (0, jsx_runtime_1.jsx)(Badge_1.Badge, __assign({ className: 'active-badge', color: active ? 'success.dark' : 'error.normal' }, { children: active ? 'ACTIVO' : 'INACTIVO' }), void 0)] }), void 0));
};
exports.HeaderTitleCard = HeaderTitleCard;
exports.HeaderTitleCard.propTypes = {
    text: prop_types_1.default.string.isRequired,
    active: prop_types_1.default.bool,
    showEditButton: prop_types_1.default.bool,
    showBadge: prop_types_1.default.bool,
    onEditClick: prop_types_1.default.func,
    className: prop_types_1.default.string,
};
var templateObject_1, templateObject_2;
