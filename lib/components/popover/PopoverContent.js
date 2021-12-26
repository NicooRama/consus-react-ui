import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
    border: `1px solid ${theme.colors.border}`,
    borderBottomRightRadius: theme.borderRadius,
    borderBottomLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs
});
export const PopoverContent = ({ children, }) => {
    return (_jsx("div", Object.assign({ css: styles }, { children: children }), void 0));
};
PopoverContent.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=PopoverContent.js.map