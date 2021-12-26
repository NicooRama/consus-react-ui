import PropTypes from 'prop-types';
import { normalizeDisplay } from "@consus/js-utils";
import { Button } from "../button/Button";
var styles = function (minWidth) { return function (theme) { return ({
    display: 'grid',
    gridTemplateColumns: "repeat(auto-fit, minmax(".concat(minWidth, "px, 1fr))"),
    gridGap: theme.spacing.xxs,
    button: {
        marginRight: 0,
        marginBottom: 0,
    },
}); }; };
export var ButtonTabs = function (_a) {
    var _b = _a.minWidth, minWidth = _b === void 0 ? 140 : _b, items = _a.items, selected = _a.selected, render = _a.render, _c = _a.className, className = _c === void 0 ? "" : _c, onClick = _a.onClick;
    render = normalizeDisplay(render);
    var isActive = function (item) { return item === selected; };
    return (React.createElement("div", { css: styles(minWidth), className: className }, items.map(function (item, key) {
        return React.createElement(Button, { key: key, onClick: function () { return onClick(item); }, active: isActive(item) }, render(item));
    })));
};
ButtonTabs.propTypes = {
    className: PropTypes.string,
    minWidth: PropTypes.number,
    items: PropTypes.array.isRequired,
    selected: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func])
};
//# sourceMappingURL=ButtonTabs.js.map