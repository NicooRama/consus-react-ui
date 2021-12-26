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
import { normalizeDisplay, StrUtils } from "@consus/js-utils";
import { MeasureEnum } from "../../types";
import { LoaderWrapper } from "../loader-wrapper/LoaderWrapper";
import { ListPaginationBar } from "../pagination/ListPaginationBar";
import { useState } from "react";
var styles = function (theme) {
    var generatedStyles = {
        '.list-content': {
            display: 'grid',
            gridTemplateColumns: '1fr',
        },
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
        generatedStyles['.list-content']["&.".concat(spacing)] = {
            gridGap: theme.spacing[spacing]
        };
    });
    return generatedStyles;
};
export var List = function (_a) {
    var _b = _a.items, items = _b === void 0 ? [] : _b, activeItem = _a.activeItem, onClick = _a.onClick, render = _a.render, _c = _a.itemSpacing, itemSpacing = _c === void 0 ? 'sm' : _c, _d = _a.emptyMessage, emptyMessage = _d === void 0 ? "No hay elementos en la lista" : _d, _e = _a.loading, loading = _e === void 0 ? false : _e, _f = _a.paginated, paginated = _f === void 0 ? false : _f, _g = _a.className, className = _g === void 0 ? "" : _g, _h = _a.paginationProps, paginationProps = _h === void 0 ? {} : _h;
    var _j = useState(paginated ? items.slice(0, paginationProps.pageSize || 5) : items), renderedItems = _j[0], setRenderedItems = _j[1];
    render = normalizeDisplay(render);
    var emptyMessageRender = (StrUtils.isString(emptyMessage) ? function () { return emptyMessage; } : emptyMessage);
    function renderItem(item) {
        return render(item, activeItem === item);
    }
    var changeItems = function (newItems) { return setRenderedItems(newItems); };
    return (_jsx("div", __assign({ css: styles, className: className }, { children: _jsx(LoaderWrapper, __assign({ loading: loading, center: true }, { children: renderedItems.length > 0 ? _jsxs("div", __assign({ className: "list-content ".concat(itemSpacing) }, { children: [_jsx("ul", __assign({ className: itemSpacing }, { children: renderedItems.map(function (item, i) { return (_jsx("li", { children: !!onClick ?
                                _jsx("div", __assign({ role: 'button', onClick: function () { return onClick(item); }, className: 'button-wrapper' }, { children: renderItem(item) }), void 0) :
                                renderItem(item) }, i)); }) }), void 0), paginated && _jsx(ListPaginationBar, __assign({ items: items, onPageChange: changeItems }, paginationProps), void 0)] }), void 0) : (emptyMessageRender)() }), void 0) }), void 0));
};
List.propTypes = {
    items: PropTypes.array.isRequired,
    onClick: PropTypes.func.isRequired,
    activeItem: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    emptyMessage: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    itemSpacing: PropTypes.oneOf(Object.values(MeasureEnum)),
    className: PropTypes.string,
    loading: PropTypes.bool,
    paginated: PropTypes.bool,
    paginationProps: PropTypes.object,
};
//# sourceMappingURL=List.js.map