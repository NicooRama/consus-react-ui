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
var styles = function (color) { return function (theme) { return ({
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
    "&.active path": {
        fill: theme.colors[color],
    },
    '&.on-corner': {
        position: "absolute",
        right: "-10px",
        top: "-10px",
    }
}); }; };
export var InteractiveButton = function (_a) {
    var icon = _a.icon, onClick = _a.onClick, _b = _a.color, color = _b === void 0 ? 'primary' : _b, _c = _a.onCorner, onCorner = _c === void 0 ? false : _c, _d = _a.active, active = _d === void 0 ? false : _d, _e = _a.className, className = _e === void 0 ? "" : _e, props = __rest(_a, ["icon", "onClick", "color", "onCorner", "active", "className"]);
    return (_jsx(ButtonWrapper, __assign({ css: styles(color), className: "".concat(!!onCorner ? 'on-corner' : '', " ").concat(active ? 'active' : '', " ").concat(className), onClick: onClick }, { children: _jsx(FontAwesomeIcon, __assign({ icon: icon }, props), void 0) }), void 0));
};
InteractiveButton.propTypes = {
    className: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
    active: PropTypes.bool,
    onCorner: PropTypes.bool,
    color: PropTypes.string,
    onClick: PropTypes.func.isRequired,
};
//# sourceMappingURL=InteractiveButton.js.map