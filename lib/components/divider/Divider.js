import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
    borderBottom: theme.border,
    width: '100%'
});
export const Divider = ({ className = "" }) => {
    return (_jsx("div", { css: styles, className: className }, void 0));
};
Divider.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=Divider.js.map