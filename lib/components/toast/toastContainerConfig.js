"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toastContainerConfig = void 0;
require("react-toastify/dist/ReactToastify.css");
var react_toastify_1 = require("react-toastify");
exports.toastContainerConfig = {
    toastClassName: "Toast-class",
    bodyClassName: "Toast-body-class",
    transition: react_toastify_1.Zoom,
    position: "top-right",
    autoClose: 10000000,
    hideProgressBar: true,
    newestOnTop: true,
    closeOnClick: true,
    rtl: false,
    pauseOnVisibilityChange: true,
    draggable: true,
    pauseOnHover: true
};
//# sourceMappingURL=toastContainerConfig.js.map