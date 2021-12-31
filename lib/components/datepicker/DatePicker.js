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
exports.DatePicker = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
require("react-datepicker/dist/react-datepicker.css");
var react_datepicker_1 = __importDefault(require("react-datepicker"));
var datePickerConfig_1 = require("./datePickerConfig");
(0, datePickerConfig_1.configDatePicker)();
var DatePicker = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, onChange = _a.onChange, _c = _a.inline, inline = _c === void 0 ? true : _c, props = __rest(_a, ["className", "onChange", "inline"]);
    return ((0, jsx_runtime_1.jsx)(react_datepicker_1.default, __assign({}, datePickerConfig_1.datePickerCustomOptions, { onChange: onChange, inline: inline }, props), void 0));
};
exports.DatePicker = DatePicker;
exports.DatePicker.propTypes = {
    inline: prop_types_1.default.bool,
    className: prop_types_1.default.string,
    selected: prop_types_1.default.instanceOf(Date),
};
//# sourceMappingURL=DatePicker.js.map