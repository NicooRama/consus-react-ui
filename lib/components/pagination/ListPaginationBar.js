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
const styles = (theme) => ({});
export const ListPaginationBar = (_a) => {
    var { items, pageSize = 5, initialPage = 0, onPageChange, className = "", hideNavigators = false } = _a, props = __rest(_a, ["items", "pageSize", "initialPage", "onPageChange", "className", "hideNavigators"]);
    const [actualPageNumber, setActualPageNumber] = useState(initialPage);
    useEffect(() => {
        changePage(actualPageNumber);
    }, [items, pageSize]);
    const pageCount = PaginationUtils.pageCount(items.length, pageSize);
    const navigationClass = (className) => (PaginationUtils.areNavigationNecesary(pageCount) || hideNavigators) ? "d-none" : className;
    const changePage = (pageNumber) => {
        const [itemsOfPage, pageSelected] = PaginationUtils.pageState(pageNumber, pageSize, items);
        setActualPageNumber(pageSelected);
        onPageChange(itemsOfPage);
    };
    const changePageNormalized = (selectedPageNumber) => changePage(selectedPageNumber.selected);
    return (_jsx(PaginationBar, Object.assign({ previousClassName: navigationClass("previous"), nextClassName: navigationClass("next"), forcePage: actualPageNumber, pageCount: pageCount, onChange: changePageNormalized }, props), void 0));
};
ListPaginationBar.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ListPaginationBar.js.map