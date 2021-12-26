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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Link } from "react-router-dom";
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
        fontSize: theme.font.size.lg,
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
            fontSize: theme.font.size.md,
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
            fontSize: theme.font.size.md,
            '&:hover': {
                backgroundColor: theme.colors.strong,
            },
            '+ .link-filled-button': {
                marginLeft: theme.spacing.sm,
            }
        }
    }
}); };
export var Header = function (_a) {
    var appName = _a.appName, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.centerButtons, centerButtons = _c === void 0 ? [] : _c, _d = _a.rightButtons, rightButtons = _d === void 0 ? [] : _d;
    return (_jsxs("navbar", __assign({ css: styles, className: className }, { children: [_jsx(Link, __assign({ to: '/', className: 'home-button' }, { children: appName }), void 0), _jsx("div", __assign({ className: 'center-buttons' }, { children: centerButtons.map(function (button) { return (_jsx(Link, __assign({ to: button.link, className: 'link-button' }, { children: button.label }), void 0)); }) }), void 0), _jsx("div", __assign({ className: 'right-buttons' }, { children: rightButtons.map(function (button) { return (_jsx(Link, __assign({ to: button.link, className: 'link-filled-button' }, { children: button.label }), void 0)); }) }), void 0)] }), void 0));
};
var buttonLinkPropTypes = PropTypes.shape({
    link: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
});
Header.propTypes = {
    appName: PropTypes.string.isRequired,
    className: PropTypes.string,
    centerButtons: PropTypes.arrayOf(buttonLinkPropTypes),
    rightButtons: PropTypes.arrayOf(buttonLinkPropTypes),
};
//# sourceMappingURL=Header.js.map