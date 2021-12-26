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
export const Popover = (_a) => {
    var { header, isOpen, children, content, className = "" } = _a, props = __rest(_a, ["header", "isOpen", "children", "content", "className"]);
    const theme = useTheme();
    const parsedContent = ({ position, childRect, popoverRect }) => {
        const color = position === 'bottom' ? theme.colors.primary : theme.colors.border;
        const style = position === 'bottom' ? { top: '2px' } : {};
        return _jsx(ArrowContainer, Object.assign({ position: position, childRect: childRect, popoverRect: popoverRect, arrowStyle: style, arrowColor: color, arrowSize: 5, className: 'popover-arrow-container', arrowClassName: 'popover-arrow' }, { children: _jsxs("div", { children: [_jsx(PopoverHeader, { children: header }, void 0), _jsx(PopoverContent, { children: content }, void 0)] }, void 0) }), void 0);
    };
    return (_jsx(ReactPopover, Object.assign({ content: parsedContent, isOpen: isOpen, reposition: true }, props, { children: children }), void 0));
};
Popover.propTypes = {
    header: PropTypes.node.isRequired,
    isOpen: PropTypes.bool.isRequired,
    children: PropTypes.node.isRequired,
    content: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Popover.js.map