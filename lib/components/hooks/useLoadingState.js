import { useState } from 'react';
export var useLoadingState = function (initialData, initiaLoading) {
    if (initiaLoading === void 0) { initiaLoading = true; }
    var _a = useState(initialData), dataState = _a[0], setDataState = _a[1];
    var _b = useState(initiaLoading), loading = _b[0], setLoading = _b[1];
    var setData = function (data, loading) {
        setDataState(data);
        if (loading !== null && loading !== undefined) {
            setLoading(loading);
        }
    };
    return [dataState, setData, loading, setLoading];
};
//# sourceMappingURL=useLoadingState.js.map