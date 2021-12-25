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
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import PropTypes from 'prop-types';
import { ActiveIndicator } from "../active-indicator/ActiveIndicator";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import { Card } from "../card/Card";
export var styles = function (theme) { return ({
    padding: 0,
    display: 'flex',
    '.card-content': {
        padding: '24px 24px 22px 16px',
        width: '98%'
    },
    '&.clickeable': {
        cursor: 'pointer',
    }
}); };
export var ListCard = function (_a) {
    var children = _a.children, onClick = _a.onClick, active = _a.active, _b = _a.className, className = _b === void 0 ? "" : _b;
    var handleClick = onClick || (function () {
    });
    return (_jsxs(Card, __assign({ css: styles, className: "".concat(className, " ").concat(!!onClick ? 'clickeable' : '') }, { children: [_jsx(ActiveIndicator, { active: active }, void 0), _jsx(ButtonWrapper, __assign({ onClick: handleClick, className: 'card-content', inherit: true }, { children: _jsx("div", { children: children }, void 0) }), void 0)] }), void 0));
};
ListCard.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    clickeable: PropTypes.bool,
};
//# sourceMappingURL=ListCard.js.map