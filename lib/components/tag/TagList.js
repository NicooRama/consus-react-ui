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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagList = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var Tag_1 = require("./Tag");
var styles = function (theme) { return ({
    display: 'flex',
    '.tag': {
        marginRight: theme.spacing.xs,
        marginBottom: theme.spacing.xs,
    },
}); };
var TagList = function (_a) {
    var items = _a.items, render = _a.render, onChange = _a.onChange, selected = _a.selected, _b = _a.className, className = _b === void 0 ? "" : _b;
    var _c = (0, react_1.useState)(selected), itemSelected = _c[0], setItemSelected = _c[1];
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
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: "tag-list ".concat(className) }, { children: items.map(function (item, key) { return ((0, jsx_runtime_1.jsx)(Tag_1.Tag, __assign({ onClick: onClick(item), active: isOptionSelected(item) }, { children: normalizedRender(item) }), key)); }) }), void 0));
};
exports.TagList = TagList;
exports.TagList.propTypes = {
    className: prop_types_1.default.string,
    items: prop_types_1.default.array.isRequired,
    render: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.func])
};
//# sourceMappingURL=TagList.js.map