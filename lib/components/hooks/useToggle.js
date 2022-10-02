"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useToggle = void 0;
var react_1 = require("react");
var useToggle = function (initialState) {
    var _a = (0, react_1.useState)(initialState), value = _a[0], setValue = _a[1];
    var toggle = function () { return setValue(!value); };
    var turnOn = function () { return setValue(true); };
    var turnOff = function () { return setValue(false); };
    return [value, { toggle: toggle, turnOn: turnOn, turnOff: turnOff }];
};
exports.useToggle = useToggle;
