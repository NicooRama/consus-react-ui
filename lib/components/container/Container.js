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
import { jsx as _jsx } from "react/jsx-runtime";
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
    return (_jsx("div", __assign({ css: styles, className: className }, { children: children }), void 0));
};
Container.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Container.js.map