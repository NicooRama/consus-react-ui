import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
    height: "auto",
    backgroundColor: "white",
    width: "4px",
    marginLeft: "4px",
    marginBottom: "4px",
    marginTop: "4px",
    borderRadius: "50px",
    '&.active': {
        backgroundColor: theme.colors.primary,
    }
});
export const ActiveIndicator = ({ active = false, className = "" }) => {
    return (_jsx("div", { css: styles, className: `${active ? 'active' : ''} ${className}`, "data-testid": 'active-indicator-test' }, void 0));
};
ActiveIndicator.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ActiveIndicator.js.map