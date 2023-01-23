"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResultMessage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var icon_utils_1 = require("../icon/icon.utils");
var FormFrame_1 = require("../form-frame/FormFrame");
var Text_1 = require("../text/Text");
var Button_1 = require("../button/Button");
var styles = function (theme) { return ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridGap: theme.spacing.sm,
    '.title, .message, .button-container': {
        textAlign: 'center',
        button: {
            margin: '0 auto'
        }
    },
}); };
var ResultMessage = function (_a) {
    var message = _a.message, title = _a.title, _b = _a.error, error = _b === void 0 ? false : _b, _c = _a.errorMessage, errorMessage = _c === void 0 ? '¡Algo salio mal!' : _c, _d = _a.buttonText, buttonText = _d === void 0 ? '' : _d, onButtonClick = _a.onButtonClick, _e = _a.className, className = _e === void 0 ? "" : _e, props = __rest(_a, ["message", "title", "error", "errorMessage", "buttonText", "onButtonClick", "className"]);
    title = !error ? title : errorMessage;
    return ((0, jsx_runtime_1.jsx)(FormFrame_1.FormFrame, __assign({ icon: (0, icon_utils_1.fontAwesomeToIcon)(error ? free_regular_svg_icons_1.faTimesCircle : free_regular_svg_icons_1.faCheckCircle), color: error ? 'error.normal' : 'success.dark', className: className }, props, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ css: styles }, { children: [(0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'lg', weight: 'semiBold', className: 'title' }, { children: title }), void 0), (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ className: 'message', size: 'sm' }, { children: message }), void 0), !!onButtonClick && (0, jsx_runtime_1.jsx)("div", __assign({ className: 'button-container' }, { children: (0, jsx_runtime_1.jsx)(Button_1.Button, __assign({ onClick: onButtonClick }, { children: buttonText }), void 0) }), void 0)] }), void 0) }), void 0));
};
exports.ResultMessage = ResultMessage;
