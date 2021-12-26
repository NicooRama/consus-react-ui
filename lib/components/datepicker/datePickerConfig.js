import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import es from 'date-fns/locale/es';
import { Portal } from "react-overlays";
export function configDatePicker() {
    registerLocale('es', es);
    setDefaultLocale('es');
}
const CalendarContainer = ({ children }) => {
    const el = document.getElementById('calendar-portal');
    return (_jsx(Portal, Object.assign({ container: el }, { children: children }), void 0));
};
export const datePickerCustomOptions = {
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