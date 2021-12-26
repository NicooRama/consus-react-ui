import { useState } from 'react';
export var useToggle = function (initialState) {
    var _a = useState(initialState), value = _a[0], setValue = _a[1];
    var toggle = function () { return setValue(!value); };
    return [value, toggle, setValue];
};
//# sourceMappingURL=useToggle.js.map