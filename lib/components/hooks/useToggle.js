"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useToggle = void 0;
var react_1 = require("react");
var useToggle = function (initialState) {
    var _a = (0, react_1.useState)(initialState), value = _a[0], setValue = _a[1];
    var toggle = function () { return setValue(!value); };
    return [value, toggle, setValue];
};
exports.useToggle = useToggle;
//# sourceMappingURL=useToggle.js.map