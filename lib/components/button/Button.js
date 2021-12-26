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
import { lighten, adjustHue } from "polished";
const styles = (color) => (theme) => {
    const { colors, font } = theme;
    const hoverOrActive = { backgroundColor: adjustHue(347, colors[color]) };
    const focus = { boxShadow: `0 0 0 0.2rem ${lighten(0.2, colors[color])}` };
    return {
        backgroundColor: colors[color],
        color: colors.textButton,
        outline: "none",
        border: 0,
        borderRadius: theme.borderRadius,
        padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`,
        lineHeight: `${theme.spacing.sm * 2}px`,
        fontSize: font.size.sm,
        cursor: 'pointer',
        '&:hover': hoverOrActive,
        '&.active': hoverOrActive,
        '&:focus': focus,
        '&.focus': focus,
    };
};
export const Button = (_a) => {
    var { onClick, children, active = false, className = "", color = 'primary' } = _a, props = __rest(_a, ["onClick", "children", "active", "className", "color"]);
    return (_jsx("button", Object.assign({ css: styles(color), className: `${className} ${active ? 'active' : ''}`, onClick: onClick }, props, { children: children }), void 0));
};
Button.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
//# sourceMappingURL=Button.js.map