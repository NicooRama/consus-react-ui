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
exports.ToggleButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var IconButton_1 = require("./IconButton");
var ToggleButton = function (_a) {
    var enabled = _a.enabled, enabledIcon = _a.enabledIcon, disabledIcon = _a.disabledIcon, onClick = _a.onClick, _b = _a.className, className = _b === void 0 ? "" : _b, children = _a.children, props = __rest(_a, ["enabled", "enabledIcon", "disabledIcon", "onClick", "className", "children"]);
    return ((0, jsx_runtime_1.jsx)(IconButton_1.IconButton, __assign({ icon: enabled ? enabledIcon : disabledIcon, onClick: onClick, className: className }, props, { children: children }), void 0));
};
exports.ToggleButton = ToggleButton;
exports.ToggleButton.propTypes = {
    enabled: prop_types_1.default.bool.isRequired,
    enabledIcon: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.object]),
    disabledIcon: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.object]),
    onClick: prop_types_1.default.func.isRequired,
    className: prop_types_1.default.string,
    children: prop_types_1.default.node,
};
//# sourceMappingURL=ToggleButton.js.map