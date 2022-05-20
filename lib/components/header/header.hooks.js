"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useActiveHeaderButton = void 0;
var react_router_dom_1 = require("react-router-dom");
var useActiveHeaderButton = function (centerButtons) {
    var pathname = (0, react_router_dom_1.useLocation)().pathname;
    var buttons = __spreadArray([], centerButtons, true);
    buttons.sort(function (a, b) { return (b.link.length - a.link.length); });
    var button = buttons.find(function (button) { return pathname.startsWith(button.link); });
    return button === null || button === void 0 ? void 0 : button.id;
};
exports.useActiveHeaderButton = useActiveHeaderButton;
//# sourceMappingURL=header.hooks.js.map