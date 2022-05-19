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
exports.ListPaginationBar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var PaginationBar_1 = require("./PaginationBar");
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var styles = function (theme) { return ({}); };
var ListPaginationBar = function (_a) {
    var items = _a.items, _b = _a.pageSize, pageSize = _b === void 0 ? 5 : _b, _c = _a.initialPage, initialPage = _c === void 0 ? 0 : _c, onPageChange = _a.onPageChange, _d = _a.className, className = _d === void 0 ? "" : _d, _e = _a.hideNavigators, hideNavigators = _e === void 0 ? false : _e, props = __rest(_a, ["items", "pageSize", "initialPage", "onPageChange", "className", "hideNavigators"]);
    var _f = (0, react_1.useState)(initialPage), actualPageNumber = _f[0], setActualPageNumber = _f[1];
    (0, react_1.useEffect)(function () {
        changePage(actualPageNumber);
    }, [items, pageSize]);
    var pageCount = js_utils_1.PaginationUtils.pageCount(items.length, pageSize);
    var navigationClass = function (className) { return (js_utils_1.PaginationUtils.areNavigationNecesary(pageCount) || hideNavigators) ? "d-none" : className; };
    var changePage = function (pageNumber) {
        var _a = js_utils_1.PaginationUtils.pageState(pageNumber, pageSize, items), itemsOfPage = _a[0], pageSelected = _a[1];
        setActualPageNumber(pageSelected);
        console.log('Cambie pagina', pageSelected, itemsOfPage);
        onPageChange(itemsOfPage, pageNumber);
    };
    var changePageNormalized = function (selectedPageNumber) { return changePage(selectedPageNumber.selected); };
    return ((0, jsx_runtime_1.jsx)(PaginationBar_1.PaginationBar, __assign({ previousClassName: navigationClass("previous"), nextClassName: navigationClass("next"), forcePage: actualPageNumber, pageCount: pageCount, onChange: changePageNormalized }, props), void 0));
};
exports.ListPaginationBar = ListPaginationBar;
exports.ListPaginationBar.propTypes = {
    className: prop_types_1.default.string,
};
//# sourceMappingURL=ListPaginationBar.js.map