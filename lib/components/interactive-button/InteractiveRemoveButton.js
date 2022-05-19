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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteractiveRemoveButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var InteractiveButton_1 = require("./InteractiveButton");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var InteractiveRemoveButton = function (_a) {
    var onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["onClick", "className"]);
    return ((0, jsx_runtime_1.jsx)(InteractiveButton_1.InteractiveButton, __assign({ color: 'error', icon: free_regular_svg_icons_1.faTimesCircle, className: className, onClick: onClick }, props), void 0));
};
exports.InteractiveRemoveButton = InteractiveRemoveButton;
exports.InteractiveRemoveButton.propTypes = {
    onClick: prop_types_1.default.func.isRequired,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=InteractiveRemoveButton.js.map