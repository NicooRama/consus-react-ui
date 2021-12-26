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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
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
    return (_jsx("div", __assign({ css: styles(minWidth), className: className }, { children: items.map(function (item, key) {
            return _jsx(Button, __assign({ onClick: function () { return onClick(item); }, active: isActive(item) }, { children: render(item) }), key);
        }) }), void 0));
};
ButtonTabs.propTypes = {
    className: PropTypes.string,
    minWidth: PropTypes.number,
    items: PropTypes.array.isRequired,
    selected: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func])
};
//# sourceMappingURL=ButtonTabs.js.map