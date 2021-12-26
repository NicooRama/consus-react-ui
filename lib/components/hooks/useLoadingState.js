import { useState } from 'react';
export const useLoadingState = (initialData, initiaLoading = true) => {
    const [dataState, setDataState] = useState(initialData);
    const [loading, setLoading] = useState(initiaLoading);
    const setData = (data, loading) => {
        setDataState(data);
        if (loading !== null && loading !== undefined) {
            setLoading(loading);
        }
    };
    return [dataState, setData, loading, setLoading];
};
//# sourceMappingURL=useLoadingState.js.map