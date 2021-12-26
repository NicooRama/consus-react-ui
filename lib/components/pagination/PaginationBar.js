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
import ReactPaginate from "react-paginate";
import { paginationConfig } from "./pagination.config";
const styles = (theme) => {
    const border = `1px solid ${theme.colors.border}`;
    return {
        '.pagination': {
            padding: 0,
            display: 'flex',
            listStyleType: 'none',
            margin: 0,
            a: {
                display: 'block',
                borderTop: border,
                borderBottom: border,
                borderRight: border,
                padding: theme.spacing.xxs,
                minWidth: 30,
                textAlign: 'center',
                cursor: 'pointer',
                textDecoration: 'none',
                color: theme.colors.text,
                outline: 'none',
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                KhtmlUserSelect: "none",
                MozUserSelect: "none",
                msUserSelect: "none",
                '&:hover': {
                    backgroundColor: theme.colors.strong,
                },
            },
            li: {
                '&.active': {
                    backgroundColor: theme.colors.primary,
                },
                '&.selected': {
                    backgroundColor: theme.colors.primary,
                },
                '&:nth-of-type(2)': {
                    a: {
                        borderLeft: border,
                    }
                }
            },
            '.previous': {
                a: {
                    borderLeft: border,
                    borderRight: 0,
                    borderTopLeftRadius: theme.borderRadius,
                    borderBottomLeftRadius: theme.borderRadius,
                }
            },
            '.next': {
                a: {
                    borderTopRightRadius: theme.borderRadius,
                    borderBottomRightRadius: theme.borderRadius,
                }
            }
        }
    };
};
export const PaginationBar = (_a) => {
    var { pageSize = 5, pageNumber = 0, pageCount, hideOnSinglePage = true, onChange, className = "react-paginate", containerClassName = 'pagination', subContainerClassName = 'pages pagination' } = _a, props = __rest(_a, ["pageSize", "pageNumber", "pageCount", "hideOnSinglePage", "onChange", "className", "containerClassName", "subContainerClassName"]);
    return ((pageCount >= 1 || !hideOnSinglePage) ?
        _jsx("div", Object.assign({ css: styles, className: className }, { children: _jsx(ReactPaginate, Object.assign({}, paginationConfig, { containerClassName: containerClassName, previousClassName: "previous", nextClassName: "next", forcePage: pageNumber, pageCount: pageCount, onPageChange: onChange, pageRangeDisplayed: pageSize }, props), void 0) }), void 0) : _jsx("div", {}, void 0));
};
PaginationBar.propTypes = {
    onChange: PropTypes.func.isRequired,
    className: PropTypes.string,
    pageSize: PropTypes.number,
    pageNumber: PropTypes.number,
    pageCount: PropTypes.number.isRequired,
    hideOnSinglePage: PropTypes.bool,
    containerClassName: PropTypes.string,
};
//# sourceMappingURL=PaginationBar.js.map