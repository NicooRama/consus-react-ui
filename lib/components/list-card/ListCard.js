import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { ActiveIndicator } from "../active-indicator/ActiveIndicator";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import { Card } from "../card/Card";
export const styles = (theme) => ({
    padding: 0,
    display: 'flex',
    '.card-content': {
        padding: '24px 24px 22px 16px',
        width: '98%'
    },
    '&.clickeable': {
        cursor: 'pointer',
    }
});
export const ListCard = ({ children, onClick, active, className = "" }) => {
    const handleClick = onClick || (() => {
    });
    return (_jsxs(Card, Object.assign({ css: styles, className: `${className} ${!!onClick ? 'clickeable' : ''}` }, { children: [_jsx(ActiveIndicator, { active: active }, void 0), _jsx(ButtonWrapper, Object.assign({ onClick: handleClick, className: 'card-content', inherit: true }, { children: _jsx("div", { children: children }, void 0) }), void 0)] }), void 0));
};
ListCard.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    clickeable: PropTypes.bool,
};
//# sourceMappingURL=ListCard.js.map