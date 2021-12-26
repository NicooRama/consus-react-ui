import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    borderTop: "1px solid ".concat(theme.colors.border),
    borderLeft: "1px solid ".concat(theme.colors.border),
    borderRight: "1px solid ".concat(theme.colors.border),
    borderTopRightRadius: theme.borderRadius,
    borderTopLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs,
    backgroundColor: theme.colors.primary,
}); };
export var PopoverHeader = function (_a) {
    var children = _a.children;
    return (React.createElement("div", { css: styles }, children));
};
PopoverHeader.propTypes = {
    children: PropTypes.node.isRequired,
};
//# sourceMappingURL=PopoverHeader.js.map