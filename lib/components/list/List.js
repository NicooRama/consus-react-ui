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
import { jsx as _jsx } from "react/jsx-runtime";
import PropTypes from 'prop-types';
import { normalizeDisplay, StrUtils } from "@consus/js-utils";
import { MeasureEnum } from "../../types";
var styles = function (theme) {
    var generatedStyles = {
        ul: {
            listStyleType: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: '1fr',
        },
        '.button-wrapper': {
            pointer: 'cursor',
            width: '100%',
            textAlign: 'inherit'
        }
    };
    Object.values(MeasureEnum).forEach(function (spacing) {
        generatedStyles.ul["&.".concat(spacing)] = {
            gridGap: theme.spacing[spacing]
        };
    });
    return generatedStyles;
};
export var List = function (_a) {
    var _b = _a.items, items = _b === void 0 ? [] : _b, activeItem = _a.activeItem, onClick = _a.onClick, render = _a.render, _c = _a.itemSpacing, itemSpacing = _c === void 0 ? 'sm' : _c, _d = _a.emptyMessage, emptyMessage = _d === void 0 ? "No hay elementos en la lista" : _d, _e = _a.className, className = _e === void 0 ? "" : _e;
    render = normalizeDisplay(render);
    var emptyMessageRender = (StrUtils.isString(emptyMessage) ? function () { return emptyMessage; } : emptyMessage);
    function renderItem(item) {
        return render(item, activeItem === item);
    }
    return (_jsx("div", __assign({ css: styles, className: className }, { children: items.length > 0 ? _jsx("ul", __assign({ className: itemSpacing }, { children: items.map(function (item, i) { return (_jsx("li", { children: !!onClick ? _jsx("div", __assign({ role: 'button', onClick: function () { return onClick(item); }, className: 'button-wrapper' }, { children: renderItem(item) }), void 0) :
                    renderItem(item) }, i)); }) }), void 0) : (emptyMessageRender)() }), void 0));
};
List.propTypes = {
    items: PropTypes.array.isRequired,
    onClick: PropTypes.func.isRequired,
    activeItem: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    emptyMessage: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    itemSpacing: PropTypes.oneOf(Object.values(MeasureEnum)),
    className: PropTypes.string,
};
//# sourceMappingURL=List.js.map