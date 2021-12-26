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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import es from 'date-fns/locale/es';
import { Portal } from "react-overlays";
export function configDatePicker() {
    registerLocale('es', es);
    setDefaultLocale('es');
}
var CalendarContainer = function (_a) {
    var children = _a.children;
    var el = document.getElementById('calendar-portal');
    return (_jsx(Portal, __assign({ container: el }, { children: children }), void 0));
};
export var datePickerCustomOptions = {
    dateFormat: "dd/MM/yyyy HH:mm",
    showTimeSelect: true,
    timeIntervals: 10,
    timeCaption: "Hora",
    fixedHeight: true,
    timeFormat: "HH:mm",
    className: "form-control",
    popperContainer: CalendarContainer
};
//# sourceMappingURL=datePickerConfig.js.map