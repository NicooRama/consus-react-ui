import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (theme) => ({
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
});
export const Loader = ({ size = 36, center = true, className = "" }) => {
    return (_jsx("div", Object.assign({ css: styles, className: `${className} ${center ? 'center' : ''}` }, { children: _jsx("div", { className: 'loader', style: { width: size, height: size } }, void 0) }), void 0));
};
Loader.propTypes = {
    size: PropTypes.number,
    center: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=Loader.js.map