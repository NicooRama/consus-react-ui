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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagList = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var Tag_1 = require("./Tag");
var styles = function (theme) { return ({
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.xs
}); };
var TagList = function (_a) {
    var _b = _a.color, color = _b === void 0 ? 'tag' : _b, items = _a.items, render = _a.render, onChange = _a.onChange, selected = _a.selected, _c = _a.conditionalClassName, conditionalClassName = _c === void 0 ? function (item) { return ''; } : _c, _d = _a.className, className = _d === void 0 ? "" : _d, props = __rest(_a, ["color", "items", "render", "onChange", "selected", "conditionalClassName", "className"]);
    var _e = (0, react_1.useState)(selected), itemSelected = _e[0], setItemSelected = _e[1];
    (0, react_1.useEffect)(function () {
        setItemSelected(selected);
    }, [selected]);
    var normalizedRender = (0, js_utils_1.normalizeDisplay)(render);
    var isOptionSelected = function (option) { return option === itemSelected; };
    var isClickeable = !!onChange;
    var onClick = function (option) {
        if (!isClickeable)
            return;
        return function () {
            var newOption = isOptionSelected(option) ? null : option;
            setItemSelected(newOption);
            onChange && onChange(newOption);
        };
    };
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: "tag-list ".concat(className) }, props, { children: items.map(function (item, key) { return ((0, jsx_runtime_1.jsx)(Tag_1.Tag, __assign({ color: color, className: conditionalClassName(item, key), onClick: onClick(item), active: isOptionSelected(item) }, { children: normalizedRender(item) }), key)); }) }), void 0));
};
exports.TagList = TagList;
