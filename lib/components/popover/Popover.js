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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { ArrowContainer, Popover as ReactPopover } from 'react-tiny-popover';
import { PopoverHeader } from "./PopoverHeader";
import { useTheme } from "@emotion/react";
import { PopoverContent } from "./PopoverContent";
export var Popover = function (_a) {
    var header = _a.header, isOpen = _a.isOpen, children = _a.children, content = _a.content, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["header", "isOpen", "children", "content", "className"]);
    var theme = useTheme();
    var parsedContent = function (_a) {
        var position = _a.position, childRect = _a.childRect, popoverRect = _a.popoverRect;
        var color = position === 'bottom' ? theme.colors.primary : theme.colors.border;
        var style = position === 'bottom' ? { top: '2px' } : {};
        return _jsx(ArrowContainer, __assign({ position: position, childRect: childRect, popoverRect: popoverRect, arrowStyle: style, arrowColor: color, arrowSize: 5, className: 'popover-arrow-container', arrowClassName: 'popover-arrow' }, { children: _jsxs("div", { children: [_jsx(PopoverHeader, { children: header }, void 0), _jsx(PopoverContent, { children: content }, void 0)] }, void 0) }), void 0);
    };
    return (_jsx(ReactPopover, __assign({ content: parsedContent, isOpen: isOpen, reposition: true }, props, { children: children }), void 0));
};
Popover.propTypes = {
    header: PropTypes.node.isRequired,
    isOpen: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    content: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Popover.js.map