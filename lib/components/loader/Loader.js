import PropTypes from 'prop-types';
var styles = function (theme) { return ({
    '.loader': {
        border: '4px solid rgba(0, 0, 0, 0.1)',
        borderRadius: "50%",
        borderLeftColor: theme.colors.primary,
        animation: "spin 1s ease infinite",
        "@keyframes spin": {
            "0%": {
                transform: "rotate(0deg)"
            },
            "100%": {
                transform: "rotate(360deg)"
            }
        }
    },
    '&.center': {
        width: "100%",
        display: "flex",
        justifyContent: "center"
    }
}); };
export var Loader = function (_a) {
    var _b = _a.size, size = _b === void 0 ? 36 : _b, _c = _a.center, center = _c === void 0 ? true : _c, _d = _a.className, className = _d === void 0 ? "" : _d;
    return (React.createElement("div", { css: styles, className: "".concat(className, " ").concat(center ? 'center' : '') },
        React.createElement("div", { className: 'loader', style: { width: size, height: size } })));
};
Loader.propTypes = {
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=Loader.js.map