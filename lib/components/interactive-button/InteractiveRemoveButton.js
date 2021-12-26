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
import { InteractiveButton } from "./InteractiveButton";
import { faTimesCircle } from "@fortawesome/free-regular-svg-icons";
export const InteractiveRemoveButton = (_a) => {
    var { onClick, className = "" } = _a, props = __rest(_a, ["onClick", "className"]);
    return (_jsx(InteractiveButton, Object.assign({ color: 'error', icon: faTimesCircle, onClick: onClick }, props), void 0));
};
InteractiveRemoveButton.propTypes = {
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=InteractiveRemoveButton.js.map