import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
    borderTop: `1px solid ${theme.colors.border}`,
    borderLeft: `1px solid ${theme.colors.border}`,
    borderRight: `1px solid ${theme.colors.border}`,
    borderTopRightRadius: theme.borderRadius,
    borderTopLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs,
    backgroundColor: theme.colors.primary,
});
export const PopoverHeader = ({ children }) => {
    return (_jsx("div", Object.assign({ css: styles }, { children: children }), void 0));
};
PopoverHeader.propTypes = {
    children: PropTypes.node.isRequired,
};
//# sourceMappingURL=PopoverHeader.js.map