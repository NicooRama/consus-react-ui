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
exports.ButtonTabs = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var js_utils_1 = require("@consus/js-utils");
var Button_1 = require("../button/Button");
var styles = function (minWidth) { return function (theme) { return ({
    display: 'grid',
    gridTemplateColumns: "repeat(auto-fit, minmax(".concat(minWidth, "px, 1fr))"),
    gridGap: theme.spacing.xxs,
    button: {
        marginRight: 0,
        marginBottom: 0,
    },
}); }; };
var ButtonTabs = function (_a) {
    var _b = _a.minWidth, minWidth = _b === void 0 ? 140 : _b, items = _a.items, selected = _a.selected, render = _a.render, _c = _a.className, className = _c === void 0 ? "" : _c, onClick = _a.onClick, _d = _a.buttonProps, buttonProps = _d === void 0 ? {} : _d, props = __rest(_a, ["minWidth", "items", "selected", "render", "className", "onClick", "buttonProps"]);
    render = (0, js_utils_1.normalizeDisplay)(render);
    var isActive = function (item) { return item === selected; };
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles(minWidth), className: className }, props, { children: items.map(function (item, key) {
            return (0, jsx_runtime_1.jsx)(Button_1.Button, __assign({ onClick: function () { return onClick(item); }, active: isActive(item) }, buttonProps, { children: render(item) }), key);
        }) }), void 0));
};
exports.ButtonTabs = ButtonTabs;
exports.ButtonTabs.propTypes = {
    className: prop_types_1.default.string,
    minWidth: prop_types_1.default.number,
    items: prop_types_1.default.array.isRequired,
    selected: prop_types_1.default.any,
    render: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.func])
};
