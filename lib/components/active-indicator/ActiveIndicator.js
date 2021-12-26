import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    height: "auto",
    backgroundColor: "white",
    width: "4px",
    marginLeft: "4px",
    marginBottom: "4px",
    marginTop: "4px",
    borderRadius: "50px",
    '&.active': {
        backgroundColor: theme.colors.primary,
    }
}); };
export var ActiveIndicator = function (_a) {
    var _b = _a.active, active = _b === void 0 ? false : _b, _c = _a.className, className = _c === void 0 ? "" : _c;
    return (_jsx("div", { css: styles, className: "".concat(active ? 'active' : '', " ").concat(className), "data-testid": 'active-indicator-test' }, void 0));
};
ActiveIndicator.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ActiveIndicator.js.map