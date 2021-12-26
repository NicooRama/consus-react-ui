import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
    maxWidth: 1128,
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
});
export const Container = ({ children, className = "" }) => {
    return (_jsx("div", Object.assign({ css: styles, className: className }, { children: children }), void 0));
};
Container.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Container.js.map