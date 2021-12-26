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
import "react-datepicker/dist/react-datepicker.css";
import DatePickerLib from "react-datepicker";
import { configDatePicker, datePickerCustomOptions } from "./datePickerConfig";
configDatePicker();
export const DatePicker = (_a) => {
    var { className = "", onChange, inline = true } = _a, props = __rest(_a, ["className", "onChange", "inline"]);
    return (_jsx(DatePickerLib, Object.assign({}, datePickerCustomOptions, { onChange: onChange, inline: inline }, props), void 0));
};
DatePicker.propTypes = {
    inline: PropTypes.bool,
    className: PropTypes.string,
    selected: PropTypes.instanceOf(Date),
};
//# sourceMappingURL=DatePicker.js.map