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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Collapse as ReactCollapse } from 'react-collapse';
import { useState } from 'react';
import { StrUtils } from "@consus/js-utils";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import { Subtitle } from '../typographic/subtitle/Subtitle';
var styles = function (theme) { return ({}); };
export var Collapse = function (_a) {
    var Title = _a.title, children = _a.children, _b = _a.initialOpen, initialOpen = _b === void 0 ? true : _b, _c = _a.className, className = _c === void 0 ? "" : _c;
    var _d = useState(initialOpen), isOpened = _d[0], setOpened = _d[1];
    return (_jsxs("div", __assign({ css: styles, className: className }, { children: [_jsx(ButtonWrapper, __assign({ className: "collapse-title ".concat(isOpened ? 'opened' : 'closed'), onClick: function () { return setOpened(!isOpened); } }, { children: StrUtils.isString(Title) ? _jsx(Subtitle, { children: Title }, void 0) : _jsx(Title, {}, void 0) }), void 0), _jsx(ReactCollapse, __assign({ isOpened: isOpened }, { children: children }), void 0)] }), void 0));
};
Collapse.propTypes = {
    title: PropTypes.node.isRequired,
    initialOpen: PropTypes.bool,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Collapse.js.map