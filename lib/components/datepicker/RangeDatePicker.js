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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { DatePicker } from "./DatePicker";
const styles = (theme) => ({
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridGap: theme.spacing.md,
    width: 'fit-content'
});
export const RangeDatePicker = (_a) => {
    var { startDate, onStartChange, endDate, onEndChange, className = "" } = _a, props = __rest(_a, ["startDate", "onStartChange", "endDate", "onEndChange", "className"]);
    return (_jsxs("div", Object.assign({ css: styles, className: className }, { children: [_jsx(DatePicker, Object.assign({ showTimeSelect: false, inline: true, selectsStart: true }, props, { selected: startDate, startDate: startDate, endDate: endDate, onChange: onStartChange }), void 0), _jsx(DatePicker, Object.assign({ showTimeSelect: false, inline: true, selectsEnd: true }, props, { selected: endDate, startDate: startDate, endDate: endDate, onChange: onEndChange }), void 0)] }), void 0));
};
RangeDatePicker.propTypes = {
    className: PropTypes.string,
    startDate: PropTypes.instanceOf(Date),
    endDate: PropTypes.instanceOf(Date),
};
//# sourceMappingURL=RangeDatePicker.js.map