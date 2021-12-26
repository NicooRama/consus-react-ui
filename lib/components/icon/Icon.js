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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
const styles = (color) => ((theme) => ({
    path: {
        fill: color || theme.colors.primary
    }
}));
export const Icon = (_a) => {
    var { icon, className = "", width = 20, height = 20, title, color } = _a, props = __rest(_a, ["icon", "className", "width", "height", "title", "color"]);
    return (_jsxs("svg", Object.assign({ css: styles(color), className: className, width: width, height: height, viewBox: icon.viewBox }, props, { children: [_jsx("path", { fillRule: "evenodd", clipRule: "evenodd", d: icon.path }, void 0), _jsx("title", { children: title }, void 0)] }), void 0));
};
Icon.propTypes = {
    icon: PropTypes.shape({
        path: PropTypes.string,
        viewBox: PropTypes.string,
    }).isRequired,
    color: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
    className: PropTypes.string,
    onClick: PropTypes.func,
};
//# sourceMappingURL=Icon.js.map