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
import { faMinus } from '@fortawesome/free-solid-svg-icons';
import { IconButton } from "./IconButton";
export const SubstractButton = (_a) => {
    var { children, onClick, className = "" } = _a, props = __rest(_a, ["children", "onClick", "className"]);
    return (_jsx(IconButton, Object.assign({ icon: faMinus, color: 'error', onClick: onClick, className: className }, props, { children: children }), void 0));
};
SubstractButton.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=SubstractButton.js.map