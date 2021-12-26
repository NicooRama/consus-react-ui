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
    return (React.createElement("navbar", { css: styles, className: className },
        React.createElement(Link, { to: '/', className: 'home-button' }, appName),
        React.createElement("div", { className: 'center-buttons' }, centerButtons.map(function (button) { return (React.createElement(Link, { to: button.link, className: 'link-button' }, button.label)); })),
        React.createElement("div", { className: 'right-buttons' }, rightButtons.map(function (button) { return (React.createElement(Link, { to: button.link, className: 'link-filled-button' }, button.label)); }))));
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