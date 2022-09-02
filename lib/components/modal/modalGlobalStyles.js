"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.modalGlobalStyles = void 0;
var common_1 = require("../../styles/common");
var modalGlobalStyles = function (theme) {
    var _a;
    return (_a = {
            ".ReactModal__Overlay": {
                zIndex: 20,
            },
            ".ReactModal__Content": {
                height: "fit-content",
                maxHeight: "85vh",
                width: "fit-content",
                margin: "0 auto",
                inset: "".concat(theme.spacing.md, "px !important")
            }
        },
        _a[common_1.mobileMediaQuery] = {
            ".ReactModal__Content": {
                width: 'auto',
                margin: 0,
            }
        },
        _a);
};
exports.modalGlobalStyles = modalGlobalStyles;
