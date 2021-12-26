import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    border: "1px solid ".concat(theme.colors.border),
    borderBottomRightRadius: theme.borderRadius,
    borderBottomLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs
}); };
export var PopoverContent = function (_a) {
    var children = _a.children;
    return (React.createElement("div", { css: styles }, children));
};
PopoverContent.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=PopoverContent.js.map