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
import { lighten } from "polished";
const styles = (theme) => ({
    backgroundColor: theme.colors.primary,
    color: 'white',
    borderRadius: 4,
    fontSize: 14,
    padding: `${theme.spacing.xs}px ${theme.spacing.xs}px`,
    border: 0,
    '&:focus': {
        outline: 'none',
        boxShadow: `0 0 0 0.15rem ${lighten(0.2, theme.colors.primary)}`,
    },
    '&:last-of-type': {
        marginRight: 0
    },
    '&.clickeable': {
        transitionDuration: '0.2s',
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: theme.colors.strong,
        }
    },
    '&.active': {
        backgroundColor: theme.colors.strong,
    }
});
export const Tag = (_a) => {
    var { children, className = "", active = false, onClick } = _a, props = __rest(_a, ["children", "className", "active", "onClick"]);
    className = `tag ${className} ${!!onClick ? 'clickeable' : ' '} ${active ? 'active' : ''}`;
    const handleClick = !!onClick ? onClick : () => { };
    return _jsx("button", Object.assign({ type: 'button', css: styles, className: className, onClick: handleClick }, props, { children: children }), void 0);
};
Tag.propTypes = {
    className: PropTypes.string,
    children: PropTypes.any,
    active: PropTypes.bool,
    onClick: PropTypes.func,
};
//# sourceMappingURL=Tag.js.map