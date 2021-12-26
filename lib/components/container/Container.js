import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
    maxWidth: 1128,
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
    margin: `${theme.spacing.md}px auto`,
});
export const Container = ({ children, className = "" }) => {
    return (_jsx("div", Object.assign({ css: styles, className: className }, { children: children }), void 0));
};
Container.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Container.js.map