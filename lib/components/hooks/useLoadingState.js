"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useLoadingState = void 0;
var react_1 = require("react");
var useLoadingState = function (initialData, initiaLoading) {
    if (initiaLoading === void 0) { initiaLoading = true; }
    var _a = (0, react_1.useState)(initialData), dataState = _a[0], setDataState = _a[1];
    var _b = (0, react_1.useState)(initiaLoading), loading = _b[0], setLoading = _b[1];
    var setData = function (data, loading) {
        setDataState(data);
        if (loading !== null && loading !== undefined) {
            setLoading(loading);
        }
    };
    return [dataState, setData, loading, setLoading];
};
exports.useLoadingState = useLoadingState;
//# sourceMappingURL=useLoadingState.js.map