"use strict";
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IconButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Button_1 = require("../button/Button");
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var common_1 = require("../../styles/common");
var styles = function (color) { return function (theme) {
    var _a, _b;
    return (_a = {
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
            '&.with-children': (_b = {
                    width: 'auto'
                },
                _b[common_1.mobileMediaQuery] = {
                    width: '100%'
                },
                _b),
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
        },
        _a[common_1.mobileMediaQuery] = {
            width: '100%'
        },
        _a);
}; };
var IconButton = function (_a) {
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
    return ((0, jsx_runtime_1.jsxs)(Button_1.Button, __assign({ className: generateClass(), onClick: onClick, color: color, css: styles(color) }, props, { children: [(0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, { icon: icon, className: "icon ".concat(iconClass, " ").concat(!!children && "with-brother") }, void 0), (!!children && (0, jsx_runtime_1.jsx)("div", __assign({ className: "children" }, { children: children }), void 0))] }), void 0));
};
exports.IconButton = IconButton;
exports.IconButton.propTypes = {
    active: prop_types_1.default.bool,
    icon: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.object]),
    variant: prop_types_1.default.oneOf(['normal', 'reversed']),
    circle: prop_types_1.default.bool,
    mini: prop_types_1.default.bool,
    onClick: prop_types_1.default.func.isRequired,
    className: prop_types_1.default.string,
    color: prop_types_1.default.string,
};
//# sourceMappingURL=IconButton.js.map