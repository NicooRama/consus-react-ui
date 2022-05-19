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
Object.defineProperty(exports, "__esModule", { value: true });
exports.columnFactory = exports.tableStyles = exports.customColumnsDefaults = exports.ReactTableConfig = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var js_utils_1 = require("@consus/js-utils");
var ReactTableLoader_1 = require("./ReactTableLoader");
var ConfirmationPopoverButton_1 = require("../popover/ConfirmationPopoverButton");
var spanishConfig = {
    previousText: 'Anterior',
    nextText: 'Siguiente',
    loadingText: 'Cargando...',
    noDataText: 'No se han encontrado filas',
    pageText: 'Página',
    ofText: 'de',
    rowsText: 'filas',
};
var customOptions = {
    defaultPageSize: 100,
    LoadingComponent: ReactTableLoader_1.ReactTableLoader,
};
var customConfig = __assign(__assign({}, spanishConfig), customOptions);
exports.ReactTableConfig = __assign(__assign(__assign({}, spanishConfig), customOptions), customConfig);
exports.customColumnsDefaults = {
    minResizeWidth: 10
};
exports.tableStyles = {
    cellClassName: 'text-center align-self-center'
};
exports.columnFactory = {
    simple: function (Header, accessor, id, className) {
        if (className === void 0) { className = exports.tableStyles.cellClassName; }
        return __assign(__assign({}, exports.customColumnsDefaults), { Header: Header, accessor: accessor, id: id, className: className });
    },
    date: function (accessor) {
        if (accessor === void 0) { accessor = 'date'; }
        return __assign(__assign({}, exports.customColumnsDefaults), { Header: 'Fecha', accessor: accessor, className: exports.tableStyles.cellClassName, Cell: function (props) { return js_utils_1.MyDateUtils.toArgFormat(props.value); } });
    },
    time: function (accessor) {
        if (accessor === void 0) { accessor = 'date'; }
        return __assign(__assign({}, exports.customColumnsDefaults), { Header: 'Hora', accessor: accessor, className: exports.tableStyles.cellClassName, Cell: function (props) { return js_utils_1.MyDateUtils.toHourFormat(props.value); } });
    },
    cell: function (Header, Cell) {
        return __assign(__assign({}, exports.customColumnsDefaults), { Header: Header, className: exports.tableStyles.cellClassName, Cell: Cell });
    },
    removeButton: function (popoverProps, id) {
        if (id === void 0) { id = "remove"; }
        return __assign(__assign({}, exports.customColumnsDefaults), { Header: '', id: id, accessor: function (value) { return value; }, sortable: false, className: exports.tableStyles.cellClassName, Cell: function () {
                return (0, jsx_runtime_1.jsx)(ConfirmationPopoverButton_1.ConfirmationPopoverButton, __assign({}, popoverProps), void 0);
            } });
    },
};
//# sourceMappingURL=reactTable.js.map