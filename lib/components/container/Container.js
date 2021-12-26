import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
    maxWidth: 1128,
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
}); };
export var Container = function (_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b;
    return (React.createElement("div", { css: styles, className: className }, children));
};
Container.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Container.js.map