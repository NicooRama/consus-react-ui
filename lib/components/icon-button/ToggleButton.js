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
import { IconButton } from "./IconButton";
export var ToggleButton = function (_a) {
    var enabled = _a.enabled, enabledIcon = _a.enabledIcon, disabledIcon = _a.disabledIcon, onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, children = _a.children, props = __rest(_a, ["enabled", "enabledIcon", "disabledIcon", "onClick", "className", "children"]);
    return (_jsx(IconButton, __assign({ icon: enabled ? enabledIcon : disabledIcon, onClick: onClick, className: className }, props, { children: children }), void 0));
};
ToggleButton.propTypes = {
    enabled: PropTypes.bool.isRequired,
    enabledIcon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    disabledIcon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
    children: PropTypes.node,
};
//# sourceMappingURL=ToggleButton.js.map