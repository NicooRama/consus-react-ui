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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { PaginationBar } from "./PaginationBar";
import { useEffect, useState } from 'react';
import { PaginationUtils } from "@consus/js-utils";
var styles = function (theme) { return ({}); };
export var ListPaginationBar = function (_a) {
    var items = _a.items, _b = _a.pageSize, pageSize = _b === void 0 ? 5 : _b, _c = _a.initialPage, initialPage = _c === void 0 ? 0 : _c, onPageChange = _a.onPageChange, _d = _a.className, className = _d === void 0 ? "" : _d, _e = _a.hideNavigators, hideNavigators = _e === void 0 ? false : _e, props = __rest(_a, ["items", "pageSize", "initialPage", "onPageChange", "className", "hideNavigators"]);
    var _f = useState(initialPage), actualPageNumber = _f[0], setActualPageNumber = _f[1];
    useEffect(function () {
        changePage(actualPageNumber);
    }, [items, pageSize]);
    var pageCount = PaginationUtils.pageCount(items.length, pageSize);
    var navigationClass = function (className) { return (PaginationUtils.areNavigationNecesary(pageCount) || hideNavigators) ? "d-none" : className; };
    var changePage = function (pageNumber) {
        var _a = PaginationUtils.pageState(pageNumber, pageSize, items), itemsOfPage = _a[0], pageSelected = _a[1];
        setActualPageNumber(pageSelected);
        onPageChange(itemsOfPage);
    };
    var changePageNormalized = function (selectedPageNumber) { return changePage(selectedPageNumber.selected); };
    return (_jsx(PaginationBar, __assign({ previousClassName: navigationClass("previous"), nextClassName: navigationClass("next"), forcePage: actualPageNumber, pageCount: pageCount, onChange: changePageNormalized }, props), void 0));
};
ListPaginationBar.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ListPaginationBar.js.map