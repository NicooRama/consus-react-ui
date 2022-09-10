"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fontAwesomeToIcon = void 0;
var fontAwesomeToIcon = function (fontAwesomeIcon) {
    var icon = fontAwesomeIcon.icon;
    return {
        path: icon[4],
        viewBox: "0 0 ".concat(icon[0], " ").concat(icon[1]),
    };
};
exports.fontAwesomeToIcon = fontAwesomeToIcon;
