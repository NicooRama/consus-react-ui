var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
const styles = (color) => (theme) => ({
    zIndex: 1,
    background: "white",
    borderRadius: "50px",
    fontSize: "22px",
    cursor: "pointer",
    transitionDuration: "0.15s",
    path: {
        transition: "0.3s",
        fill: "#0000004f"
    },
    "&:hover path": {
        fill: theme.colors[color],
    },
    '&.on-corner': {
        position: "absolute",
        right: "-10px",
        top: "-10px",
    }
});
export const InteractiveButton = (_a) => {
    var { icon, onClick, color = 'primary', onCorner = false, className = "" } = _a, props = __rest(_a, ["icon", "onClick", "color", "onCorner", "className"]);
    return (_jsx(ButtonWrapper, Object.assign({ css: styles(color), className: `${!!onCorner ? 'on-corner' : ''} ${className}`, onClick: onClick }, { children: _jsx(FontAwesomeIcon, Object.assign({ icon: icon }, props), void 0) }), void 0));
};
InteractiveButton.propTypes = {
    className: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
    onCorner: PropTypes.bool,
    color: PropTypes.string,
    onClick: PropTypes.func.isRequired,
};
//# sourceMappingURL=InteractiveButton.js.map