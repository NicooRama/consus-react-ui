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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Header = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_router_dom_1 = require("react-router-dom");
var styles = function (theme) { return ({
    backgroundColor: '#343a40',
    position: 'sticky',
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.sm,
    paddingLeft: theme.spacing.lg,
    paddingRight: theme.spacing.lg,
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridRowGap: theme.spacing.md,
    gridAutoRows: 'minmax(min-content, max-content)',
    '@media (min-width: 768px)': {
        gridTemplateColumns: 'auto 1fr auto',
        gridColumnGap: theme.spacing.md,
        alignItems: 'center',
    },
    '.home-button': {
        color: theme.colors.strong,
        textDecoration: 'none',
        fontSize: theme.font.size.md,
        '&:hover': {
            color: 'white',
        }
    },
    '.center-buttons': {
        '@media (min-width: 768px)': {
            justifySelf: 'center',
        },
        '.link-button': {
            color: 'hsla(0,0%,100%,.5)',
            textDecoration: 'none',
            fontSize: theme.font.size.sm,
            '&:hover': {
                color: theme.colors.primary,
            },
            '+ .link-button': {
                marginLeft: theme.spacing.sm,
            }
        }
    },
    '.right-buttons': {
        '.link-filled-button': {
            display: 'inline-flex',
            backgroundColor: theme.colors.primary,
            color: theme.colors.secondaryTextButton,
            padding: "".concat(theme.spacing.sm, "px ").concat(theme.spacing.md, "px"),
            textDecoration: 'none',
            fontSize: theme.font.size.sm,
            '&:hover': {
                backgroundColor: theme.colors.strong,
            },
            '+ .link-filled-button': {
                marginLeft: theme.spacing.sm,
            }
        }
    }
}); };
var Header = function (_a) {
    var appName = _a.appName, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.centerButtons, centerButtons = _c === void 0 ? [] : _c, _d = _a.rightButtons, rightButtons = _d === void 0 ? [] : _d;
    return ((0, jsx_runtime_1.jsxs)("navbar", __assign({ css: styles, className: className }, { children: [(0, jsx_runtime_1.jsx)(react_router_dom_1.Link, __assign({ to: '/', className: 'home-button' }, { children: appName }), void 0), (0, jsx_runtime_1.jsx)("div", __assign({ className: 'center-buttons' }, { children: centerButtons.map(function (button) { return ((0, jsx_runtime_1.jsx)(react_router_dom_1.Link, __assign({ to: button.link, className: 'link-button' }, { children: button.label }), void 0)); }) }), void 0), (0, jsx_runtime_1.jsx)("div", __assign({ className: 'right-buttons' }, { children: rightButtons.map(function (button) { return ((0, jsx_runtime_1.jsx)(react_router_dom_1.Link, __assign({ to: button.link, className: 'link-filled-button' }, { children: button.label }), void 0)); }) }), void 0)] }), void 0));
};
exports.Header = Header;
var buttonLinkPropTypes = prop_types_1.default.shape({
    link: prop_types_1.default.string.isRequired,
    label: prop_types_1.default.string.isRequired,
});
exports.Header.propTypes = {
    appName: prop_types_1.default.string.isRequired,
    className: prop_types_1.default.string,
    centerButtons: prop_types_1.default.arrayOf(buttonLinkPropTypes),
    rightButtons: prop_types_1.default.arrayOf(buttonLinkPropTypes),
};
//# sourceMappingURL=Header.js.map