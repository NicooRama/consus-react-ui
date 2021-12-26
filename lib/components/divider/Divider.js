import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    borderBottom: theme.border,
    width: '100%'
}); };
export var Divider = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b;
    return (_jsx("div", { css: styles, className: className }, void 0));
};
Divider.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=Divider.js.map