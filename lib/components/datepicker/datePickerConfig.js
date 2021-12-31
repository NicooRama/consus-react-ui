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
exports.datePickerCustomOptions = exports.configDatePicker = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_datepicker_1 = require("react-datepicker");
var es_1 = __importDefault(require("date-fns/locale/es"));
var react_overlays_1 = require("react-overlays");
function configDatePicker() {
    (0, react_datepicker_1.registerLocale)('es', es_1.default);
    (0, react_datepicker_1.setDefaultLocale)('es');
}
exports.configDatePicker = configDatePicker;
var CalendarContainer = function (_a) {
    var children = _a.children;
    var el = document.getElementById('calendar-portal');
    return ((0, jsx_runtime_1.jsx)(react_overlays_1.Portal, __assign({ container: el }, { children: children }), void 0));
};
exports.datePickerCustomOptions = {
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