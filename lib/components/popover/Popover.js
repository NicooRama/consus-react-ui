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
exports.Popover = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_tiny_popover_1 = require("react-tiny-popover");
var PopoverHeader_1 = require("./PopoverHeader");
var react_1 = require("@emotion/react");
var PopoverContent_1 = require("./PopoverContent");
var js_utils_1 = require("@consus/js-utils");
var styled_1 = __importDefault(require("@emotion/styled"));
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n    background-color: white;\n"], ["\n    background-color: white;\n"])));
var Popover = function (_a) {
    var header = _a.header, isOpen = _a.isOpen, children = _a.children, content = _a.content, _b = _a.className, className = _b === void 0 ? "" : _b, onClose = _a.onClose, _c = _a.contentStyles, contentStyles = _c === void 0 ? {} : _c, props = __rest(_a, ["header", "isOpen", "children", "content", "className", "onClose", "contentStyles"]);
    var theme = (0, react_1.useTheme)();
    var parsedContent = function (_a) {
        var position = _a.position, childRect = _a.childRect, popoverRect = _a.popoverRect;
        var color = position === 'bottom' ? theme.colors.primary.normal : theme.colors.border;
        var style = position === 'bottom' ? { top: '2px' } : {};
        return (0, jsx_runtime_1.jsx)(react_tiny_popover_1.ArrowContainer, __assign({ position: position, childRect: childRect, popoverRect: popoverRect, arrowStyle: style, arrowColor: color, arrowSize: 5, className: 'popover-arrow-container', arrowClassName: 'popover-arrow' }, { children: (0, jsx_runtime_1.jsxs)(Container, { children: [js_utils_1.StrUtils.isString(header) ? (0, jsx_runtime_1.jsx)(PopoverHeader_1.PopoverHeader, __assign({ onClose: onClose }, { children: header }), void 0) :
                        header({ onClose: onClose }), (0, jsx_runtime_1.jsx)(PopoverContent_1.PopoverContent, __assign({ className: 'popover-content', style: contentStyles }, { children: content }), void 0)] }, void 0) }), void 0);
    };
    return ((0, jsx_runtime_1.jsx)(react_tiny_popover_1.Popover, __assign({ content: parsedContent, isOpen: isOpen, reposition: true, onClickOutside: onClose, containerStyle: { zIndex: '10' } }, props, { children: children }), void 0));
};
exports.Popover = Popover;
exports.Popover.propTypes = {
    header: prop_types_1.default.node.isRequired,
    isOpen: prop_types_1.default.bool.isRequired,
    children: prop_types_1.default.node.isRequired,
    content: prop_types_1.default.node.isRequired,
    className: prop_types_1.default.string,
};
var templateObject_1;
