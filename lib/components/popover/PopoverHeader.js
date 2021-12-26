var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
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
    return (_jsx("div", __assign({ css: styles }, { children: children }), void 0));
};
PopoverHeader.propTypes = {
    children: PropTypes.node.isRequired,
};
//# sourceMappingURL=PopoverHeader.js.map