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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Button } from "../button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
var styles = function (color) { return function (theme) { return ({
    '.children': {
        display: 'inline-flex'
    },
    '.icon.with-brother': {
        marginRight: theme.spacing.xxs,
    },
    '&.circle': {
        borderRadius: 50,
        position: 'relative',
        padding: "".concat(theme.spacing.sm / 2, "px ").concat(theme.spacing.sm, "px")
    },
    '&.mini': {
        fontSize: theme.font.size.xxs,
        padding: "".concat(theme.spacing.xxs, "px ").concat(theme.spacing.xxs + 2, "px"),
        height: 'auto',
    },
    '&.with-children': {
        width: 'auto',
    },
    '&.reversed': {
        border: "1px solid ".concat(theme.colors[color]),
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
}); }; };
export var IconButton = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, icon = _a.icon, _c = _a.iconClass, iconClass = _c === void 0 ? "" : _c, _d = _a.mini, mini = _d === void 0 ? false : _d, _e = _a.circle, circle = _e === void 0 ? false : _e, onClick = _a.onClick, children = _a.children, _f = _a.color, color = _f === void 0 ? 'primary' : _f, _g = _a.variant, variant = _g === void 0 ? 'normal' : _g, props = __rest(_a, ["className", "icon", "iconClass", "mini", "circle", "onClick", "children", "color", "variant"]);
    var generateClass = function () {
        var generatedClass = "";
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
    return (_jsxs(Button, __assign({ className: generateClass(), onClick: onClick, color: color, css: styles(color) }, props, { children: [_jsx(FontAwesomeIcon, { icon: icon, className: "icon ".concat(iconClass, " ").concat(!!children && "with-brother") }, void 0), (!!children && _jsx("div", __assign({ className: "children" }, { children: children }), void 0))] }), void 0));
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