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
exports.InteractiveButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var utils_1 = require("../../utils");
var styles = function (color) { return function (theme) { return ({
    zIndex: 1,
    background: "white",
    borderRadius: "50px",
    fontSize: "22px",
    cursor: "pointer",
    transitionDuration: "0.15s",
    path: {
        transition: "0.3s",
        fill: "#0000004f"
    },
    "&:hover path": {
        fill: (0, utils_1.getIn)(theme.colors, color),
    },
    "&.active path": {
        fill: (0, utils_1.getIn)(theme.colors, color),
    },
    '&.on-corner': {
        position: "absolute",
        right: "-10px",
        top: "-10px",
    }
}); }; };
var InteractiveButton = function (_a) {
    var icon = _a.icon, onClick = _a.onClick, _b = _a.color, color = _b === void 0 ? 'primary.normal' : _b, _c = _a.onCorner, onCorner = _c === void 0 ? false : _c, _d = _a.active, active = _d === void 0 ? false : _d, _e = _a.className, className = _e === void 0 ? "" : _e, props = __rest(_a, ["icon", "onClick", "color", "onCorner", "active", "className"]);
    return ((0, jsx_runtime_1.jsx)(ButtonWrapper_1.ButtonWrapper, __assign({ css: styles(color), className: "".concat(!!onCorner ? 'on-corner' : '', " ").concat(active ? 'active' : '', " ").concat(className), onClick: onClick }, { children: (0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, __assign({ icon: icon }, props), void 0) }), void 0));
};
exports.InteractiveButton = InteractiveButton;
exports.InteractiveButton.propTypes = {
    className: prop_types_1.default.string,
    icon: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.object]).isRequired,
    active: prop_types_1.default.bool,
    onCorner: prop_types_1.default.bool,
    color: prop_types_1.default.string,
    onClick: prop_types_1.default.func.isRequired,
};
