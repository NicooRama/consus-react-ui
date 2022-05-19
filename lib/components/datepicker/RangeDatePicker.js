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
exports.RangeDatePicker = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var DatePicker_1 = require("./DatePicker");
var common_1 = require("../../styles/common");
var styles = function (theme) {
    var _a;
    return (_a = {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridGap: theme.spacing.md,
            width: 'fit-content'
        },
        _a[common_1.mobileMediaQuery] = {
            gridTemplateColumns: '1fr',
        },
        _a);
};
var RangeDatePicker = function (_a) {
    var startDate = _a.startDate, onStartChange = _a.onStartChange, endDate = _a.endDate, onEndChange = _a.onEndChange, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["startDate", "onStartChange", "endDate", "onEndChange", "className"]);
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: className }, { children: [(0, jsx_runtime_1.jsx)(DatePicker_1.DatePicker, __assign({ showTimeSelect: false, inline: true, selectsStart: true }, props, { selected: startDate, startDate: startDate, endDate: endDate, onChange: onStartChange }), void 0), (0, jsx_runtime_1.jsx)(DatePicker_1.DatePicker, __assign({ showTimeSelect: false, inline: true, selectsEnd: true }, props, { selected: endDate, startDate: startDate, endDate: endDate, onChange: onEndChange }), void 0)] }), void 0));
};
exports.RangeDatePicker = RangeDatePicker;
exports.RangeDatePicker.propTypes = {
    className: prop_types_1.default.string,
    startDate: prop_types_1.default.instanceOf(Date),
    endDate: prop_types_1.default.instanceOf(Date),
};
//# sourceMappingURL=RangeDatePicker.js.map