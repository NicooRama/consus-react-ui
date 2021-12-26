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
import { Button } from "../button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const styles = (color) => (theme) => ({
    '.children': {
        display: 'inline-flex'
    },
    '.icon.with-brother': {
        marginRight: theme.spacing.xxs,
    },
    '&.circle': {
        borderRadius: 50,
        position: 'relative',
        padding: `${theme.spacing.sm / 2}px ${theme.spacing.sm}px`
    },
    '&.mini': {
        fontSize: theme.font.size.xxs,
        padding: `${theme.spacing.xxs}px ${theme.spacing.xxs + 2}px`,
        height: 'auto',
    },
    '&.with-children': {
        width: 'auto',
    },
    '&.reversed': {
        border: `1px solid ${theme.colors[color]}`,
        backgroundColor: 'transparent',
        '&.circle': {
            borderRadius: 50,
            position: 'relative',
        },
        '.children': {
            color: theme.colors[color],
            '&:hover': {
                color: 'white',
            }
        },
        svg: {
            path: {
                fill: theme.colors[color],
            }
        },
        '&:hover': {
            transitionDuration: '0.2s',
            backgroundColor: theme.colors[color],
            svg: {
                path: {
                    fill: 'white',
                }
            },
        },
        '&:focus': {
            boxShadow: 'none',
        },
        '&[disabled="true"], &[disabled]': {
            '&:hover': {
                backgroundColor: 'inherit',
                svg: {
                    path: {
                        fill: theme.colors[color],
                    }
                },
            }
        }
    }
});
export const IconButton = (_a) => {
    var { className = "", icon, iconClass = "", mini = false, circle = false, onClick, children, color = 'primary', variant = 'normal' } = _a, props = __rest(_a, ["className", "icon", "iconClass", "mini", "circle", "onClick", "children", "color", "variant"]);
    const generateClass = () => {
        let generatedClass = "";
        if (variant === 'reversed')
            generatedClass += "reversed ";
        if (circle)
            generatedClass += "circle ";
        if (mini)
            generatedClass += "mini ";
        if (children)
            generatedClass += "with-children ";
        generatedClass += className;
        return generatedClass;
    };
    return (_jsxs(Button, Object.assign({ className: generateClass(), onClick: onClick, color: color, css: styles(color) }, props, { children: [_jsx(FontAwesomeIcon, { icon: icon, className: `icon ${iconClass} ${!!children && "with-brother"}` }, void 0), (!!children && _jsx("div", Object.assign({ className: "children" }, { children: children }), void 0))] }), void 0));
};
IconButton.propTypes = {
    active: PropTypes.bool,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    variant: PropTypes.oneOf(['normal', 'reversed']),
    circle: PropTypes.bool,
    mini: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
    color: PropTypes.string,
};
//# sourceMappingURL=IconButton.js.map