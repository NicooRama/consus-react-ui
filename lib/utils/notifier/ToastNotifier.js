"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createToastNotifier = void 0;
var react_toastify_1 = require("react-toastify");
var createToastNotifier = function (defaultMessage) { return ({
    showError: function (message) { return react_toastify_1.toast.error(message || defaultMessage); },
    showSuccess: function (message) { return react_toastify_1.toast.success(message); },
}); };
exports.createToastNotifier = createToastNotifier;
