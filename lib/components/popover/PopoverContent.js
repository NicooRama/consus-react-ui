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
    border: "1px solid ".concat(theme.colors.border),
    borderBottomRightRadius: theme.borderRadius,
    borderBottomLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs
}); };
export var PopoverContent = function (_a) {
    var children = _a.children;
    return (_jsx("div", __assign({ css: styles }, { children: children }), void 0));
};
PopoverContent.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=PopoverContent.js.map