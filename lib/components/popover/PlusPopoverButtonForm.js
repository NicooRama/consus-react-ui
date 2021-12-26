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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Popover } from "./Popover";
import { PlusButton } from "../icon-button/PlusButton";
import { useState } from "react";
export const PlusPopoverButtonForm = (_a) => {
    var { header, children, initialOpen = false, className = "", positions = ['top', 'bottom', 'left', 'right'] } = _a, props = __rest(_a, ["header", "children", "initialOpen", "className", "positions"]);
    const [isOpen, setIsOpen] = useState(initialOpen);
    const closeModal = () => setIsOpen(false);
    return (_jsx(Popover, Object.assign({ isOpen: isOpen, header: header, content: children({ closeModal }), positions: positions }, props, { children: _jsx("div", Object.assign({ className: className }, { children: _jsx(PlusButton, { onClick: () => setIsOpen(!isOpen), mini: true, circle: true }, void 0) }), void 0) }), void 0));
};
PlusPopoverButtonForm.propTypes = {
    className: PropTypes.string,
    header: PropTypes.node,
    children: PropTypes.any.isRequired,
    initialOpen: PropTypes.bool,
};
//# sourceMappingURL=PlusPopoverButtonForm.js.map