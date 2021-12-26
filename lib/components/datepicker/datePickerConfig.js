import { registerLocale, setDefaultLocale } from "react-datepicker";
import es from 'date-fns/locale/es';
import { Portal } from "react-overlays";
import React from "react";
export function configDatePicker() {
    registerLocale('es', es);
    setDefaultLocale('es');
}
var CalendarContainer = function (_a) {
    var children = _a.children;
    var el = document.getElementById('calendar-portal');
    return (React.createElement(Portal, { container: el }, children));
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