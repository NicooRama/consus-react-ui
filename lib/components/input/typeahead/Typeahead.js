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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Typeahead = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_bootstrap_typeahead_1 = require("react-bootstrap-typeahead");
require("react-bootstrap-typeahead/css/Typeahead.css");
var input_styles_1 = require("../input.styles");
var optionsStyles_1 = require("../../select/optionsStyles");
var polished_1 = require("polished");
var typeahead_config_1 = require("./typeahead.config");
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var styles = function (size) { return function (theme) {
    var defaultStyles = (0, input_styles_1.inputStyles)(size)(theme);
    var defaultOptionsStyles = (0, optionsStyles_1.optionsStyles)(theme);
    var defaultOptionStyles = (0, optionsStyles_1.optionStyles)(theme);
    defaultOptionStyles.width = undefined;
    return {
        input: __assign({}, defaultStyles),
        '.rbt-input-multi': __assign(__assign({}, defaultStyles), { input: {
                height: (theme.spacing[size] * 2) - 3,
            }, '.rbt-input-main': {
                margin: 0,
                paddingLeft: "".concat(theme.spacing.xxs, "px !important"),
            }, '.rbt-input-hint': {}, '.rbt-close': {
                padding: 0,
                backgroundColor: 'transparent',
                border: 0,
                paddingRight: 7,
                cursor: 'pointer',
            }, '.rbt-token': {
                backgroundColor: (0, polished_1.opacify)(0.5, theme.colors.primary.normal),
                color: theme.colors.typographic.solid,
                fontSize: theme.font.size.xs,
                paddingTop: 2,
                paddingBottom: 2,
                '.rbt-token-label': {
                    padding: 0,
                }
            }, '.rbt-token-active': {
                backgroundColor: theme.colors.primary.darken,
            } }),
        '.rbt-input-hint': {},
        '.rbt-menu': __assign(__assign({}, defaultOptionsStyles), { a: __assign(__assign({}, defaultOptionStyles), { backgroundColor: 'transparent', display: 'block', textDecoration: 'none', color: theme.colors.typographic.solid, cursor: 'pointer', '.rbt-highlight-text': {
                    backgroundColor: 'transparent',
                }, '&.active': {
                    backgroundColor: theme.colors.primary.normal,
                } }) }),
        'span.sr-only.visually-hidden': {
            display: 'none'
        },
        'div.rbt-aux > button': {
            fontSize: theme.font.size.lg,
            padding: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
        }
    };
}; };
var Typeahead = function (_a) {
    var _b = _a.size, size = _b === void 0 ? 'sm' : _b, options = _a.options, onInputChange = _a.onInputChange, _c = _a.controlledSort, controlledSort = _c === void 0 ? false : _c, _d = _a.type, type = _d === void 0 ? 'normal' : _d, _e = _a.loading, loading = _e === void 0 ? false : _e, resultsPerPage = _a.resultsPerPage, _f = _a.onPaginate, onPaginate = _f === void 0 ? function () { } : _f, props = __rest(_a, ["size", "options", "onInputChange", "controlledSort", "type", "loading", "resultsPerPage", "onPaginate"]);
    var Component = type === 'normal' ? react_bootstrap_typeahead_1.Typeahead : react_bootstrap_typeahead_1.AsyncTypeahead;
    var _g = (0, react_1.useState)([]), sortedOptions = _g[0], setSortedOptions = _g[1];
    (0, react_1.useEffect)(function () {
        if (!controlledSort) {
            return;
        }
        setSortedOptions(__spreadArray([], options, true));
    }, [options, options.length, controlledSort]);
    var setNormalizedSearchText = function (text) {
        if (onInputChange) {
            onInputChange(text);
        }
        if (!controlledSort) {
            return;
        }
        var searchText = js_utils_1.StrUtils.normalize(text.trim());
        if (!searchText)
            setSortedOptions(__spreadArray([], options, true));
        sortedOptions.sort((0, js_utils_1.sortPrioritizingStart)(searchText, props.labelKey));
    };
    return ((0, jsx_runtime_1.jsx)(Component, __assign({ css: styles(size), isLoading: loading }, typeahead_config_1.typeaheadConfig, { clearButton: true, options: controlledSort ? sortedOptions : options, onInputChange: setNormalizedSearchText, onSearch: function () {
        }, onPaginate: onPaginate, maxResults: resultsPerPage - 1, minLength: 2, paginate: true, useCache: false }, props), void 0));
};
exports.Typeahead = Typeahead;
