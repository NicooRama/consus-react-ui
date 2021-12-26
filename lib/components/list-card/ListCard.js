import React from 'react';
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
    return (React.createElement(Card, { css: styles, className: "".concat(className, " ").concat(!!onClick ? 'clickeable' : '') },
        React.createElement(ActiveIndicator, { active: active }),
        React.createElement(ButtonWrapper, { onClick: handleClick, className: 'card-content', inherit: true },
            React.createElement("div", null, children))));
};
ListCard.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    clickeable: PropTypes.bool,
};
//# sourceMappingURL=ListCard.js.map