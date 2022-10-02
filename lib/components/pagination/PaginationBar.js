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
exports.PaginationBar = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_paginate_1 = __importDefault(require("react-paginate"));
var pagination_config_1 = require("./pagination.config");
var styles = function (theme) {
    var border = "1px solid ".concat(theme.colors.border);
    return {
        '.pagination': {
            padding: 0,
            display: 'flex',
            flexWrap: 'wrap',
            listStyleType: 'none',
            gap: theme.spacing.xs,
            margin: 0,
            a: {
                display: 'block',
                padding: theme.spacing.xs,
                minWidth: 18,
                textAlign: 'center',
                cursor: 'pointer',
                textDecoration: 'none',
                color: theme.colors.primary.normal,
                outline: 'none',
                fontWeight: theme.font.weight.semiBold,
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                KhtmlUserSelect: "none",
                MozUserSelect: "none",
                msUserSelect: "none",
                '&:hover': {
                    color: theme.colors.primary.darkest,
                },
            },
            li: {
                '&.active': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.light,
                        borderRadius: 50,
                    }
                },
                '&:active': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.normal,
                        borderRadius: 50,
                    }
                },
                '&.selected': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.light,
                        borderRadius: 50,
                    }
                },
                '&:hover': {
                    a: {
                        color: theme.colors.primary.darkest,
                        backgroundColor: theme.colors.primary.normal,
                        borderRadius: 50,
                    }
                }
            },
            '.previous': {
                a: {}
            },
            '.next': {
                a: {}
            }
        }
    };
};
var PaginationBar = function (_a) {
    var _b = _a.pageSize, pageSize = _b === void 0 ? 5 : _b, _c = _a.pageNumber, pageNumber = _c === void 0 ? 0 : _c, pageCount = _a.pageCount, _d = _a.hideOnSinglePage, hideOnSinglePage = _d === void 0 ? true : _d, onChange = _a.onChange, _e = _a.className, className = _e === void 0 ? "react-paginate" : _e, _f = _a.containerClassName, containerClassName = _f === void 0 ? 'pagination' : _f, _g = _a.subContainerClassName, subContainerClassName = _g === void 0 ? 'pages pagination' : _g, props = __rest(_a, ["pageSize", "pageNumber", "pageCount", "hideOnSinglePage", "onChange", "className", "containerClassName", "subContainerClassName"]);
    return ((pageCount >= 1 || !hideOnSinglePage) ?
        (0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: className }, { children: (0, jsx_runtime_1.jsx)(react_paginate_1.default, __assign({}, pagination_config_1.paginationConfig, { containerClassName: containerClassName, previousClassName: "previous", nextClassName: "next", forcePage: pageNumber, pageCount: pageCount, onPageChange: onChange, pageRangeDisplayed: pageSize }, props), void 0) }), void 0) : (0, jsx_runtime_1.jsx)("div", {}, void 0));
};
exports.PaginationBar = PaginationBar;
exports.PaginationBar.propTypes = {
    onChange: prop_types_1.default.func.isRequired,
    className: prop_types_1.default.string,
    pageSize: prop_types_1.default.number,
    pageNumber: prop_types_1.default.number,
    pageCount: prop_types_1.default.number.isRequired,
    hideOnSinglePage: prop_types_1.default.bool,
    containerClassName: prop_types_1.default.string,
};
