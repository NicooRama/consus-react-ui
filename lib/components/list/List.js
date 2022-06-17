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
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.List = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var js_utils_1 = require("@consus/js-utils");
var types_1 = require("../../types");
var LoaderWrapper_1 = require("../loader-wrapper/LoaderWrapper");
var ListPaginationBar_1 = require("../pagination/ListPaginationBar");
var react_1 = __importStar(require("react"));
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
    Object.values(types_1.MeasureEnum).forEach(function (spacing) {
        generatedStyles.ul["&.".concat(spacing)] = {
            gridGap: theme.spacing[spacing]
        };
        generatedStyles['.list-content']["&.".concat(spacing)] = {
            gridGap: theme.spacing[spacing]
        };
    });
    return generatedStyles;
};
var List = function (_a) {
    var _b = _a.items, items = _b === void 0 ? [] : _b, activeItem = _a.activeItem, onClick = _a.onClick, render = _a.render, _c = _a.itemSpacing, itemSpacing = _c === void 0 ? 'sm' : _c, _d = _a.emptyMessage, emptyMessage = _d === void 0 ? "No hay elementos en la lista" : _d, _e = _a.loading, loading = _e === void 0 ? false : _e, _f = _a.paginated, paginated = _f === void 0 ? false : _f, _g = _a.className, className = _g === void 0 ? "" : _g, _h = _a.paginationProps, paginationProps = _h === void 0 ? {} : _h, props = __rest(_a, ["items", "activeItem", "onClick", "render", "itemSpacing", "emptyMessage", "loading", "paginated", "className", "paginationProps"]);
    var _j = (0, react_1.useState)(paginated ? items.slice(0, paginationProps.pageSize || 5) : items), renderedItems = _j[0], setRenderedItems = _j[1];
    var _k = (0, react_1.useState)((paginationProps === null || paginationProps === void 0 ? void 0 : paginationProps.initialPage) || 0), pageNumber = _k[0], setPageNumber = _k[1];
    (0, react_1.useEffect)(function () {
        var pageSize = paginationProps.pageSize || 5;
        setRenderedItems(paginated ? items.slice(pageNumber * pageSize, (pageNumber * pageSize) + pageSize) : items);
    }, [items, paginationProps.pageSize]);
    render = (0, js_utils_1.normalizeDisplay)(render);
    var emptyMessageRender = (js_utils_1.StrUtils.isString(emptyMessage) || react_1.default.isValidElement(emptyMessage) ? function () { return emptyMessage; } : emptyMessage);
    function renderItem(item) {
        return render(item, activeItem === item);
    }
    var changeItems = function (newItems, newPageNumber) {
        setPageNumber(newPageNumber);
        setRenderedItems(newItems);
    };
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: className }, props, { children: (0, jsx_runtime_1.jsx)(LoaderWrapper_1.LoaderWrapper, __assign({ loading: loading, center: true }, { children: renderedItems.length > 0 ? (0, jsx_runtime_1.jsxs)("div", __assign({ className: "list-content ".concat(itemSpacing) }, { children: [(0, jsx_runtime_1.jsx)("ul", __assign({ className: itemSpacing }, { children: renderedItems.map(function (item, i) { return ((0, jsx_runtime_1.jsx)("li", { children: !!onClick ?
                                (0, jsx_runtime_1.jsx)("div", __assign({ role: 'button', onClick: function () { return onClick(item); }, className: 'button-wrapper' }, { children: renderItem(item) }), void 0) :
                                renderItem(item) }, i)); }) }), void 0), paginated && (0, jsx_runtime_1.jsx)(ListPaginationBar_1.ListPaginationBar, __assign({ items: items, onPageChange: changeItems }, paginationProps), void 0)] }), void 0) : (emptyMessageRender)() }), void 0) }), void 0));
};
exports.List = List;
