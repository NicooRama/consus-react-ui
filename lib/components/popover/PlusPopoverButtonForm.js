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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Popover } from "./Popover";
import { PlusButton } from "../icon-button/PlusButton";
import { useState } from "react";
export var PlusPopoverButtonForm = function (_a) {
    var header = _a.header, children = _a.children, _b = _a.initialOpen, initialOpen = _b === void 0 ? false : _b, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.positions, positions = _d === void 0 ? ['top', 'bottom', 'left', 'right'] : _d, props = __rest(_a, ["header", "children", "initialOpen", "className", "positions"]);
    var _e = useState(initialOpen), isOpen = _e[0], setIsOpen = _e[1];
    var closeModal = function () { return setIsOpen(false); };
    return (_jsx(Popover, __assign({ isOpen: isOpen, header: header, content: children({ closeModal: closeModal }), positions: positions }, props, { children: _jsx("div", __assign({ className: className }, { children: _jsx(PlusButton, { onClick: function () { return setIsOpen(!isOpen); }, mini: true, circle: true }, void 0) }), void 0) }), void 0));
};
PlusPopoverButtonForm.propTypes = {
    className: PropTypes.string,
    header: PropTypes.node,
    children: PropTypes.any.isRequired,
    initialOpen: PropTypes.bool,
};
//# sourceMappingURL=PlusPopoverButtonForm.js.map