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
exports.ListCard = exports.styles = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var ActiveIndicator_1 = require("../active-indicator/ActiveIndicator");
var Card_1 = require("../card/Card");
var styles = function () { return ({
    padding: 0,
    display: 'flex',
    '.card-content': {
        padding: '24px 24px 22px 16px',
        width: '98%'
    },
    '&.clickeable': {
        cursor: 'pointer',
    }
}); };
exports.styles = styles;
var ListCard = function (_a) {
    var children = _a.children, onClick = _a.onClick, active = _a.active, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["children", "onClick", "active", "className"]);
    var handleClick = onClick || (function () {
    });
    return ((0, jsx_runtime_1.jsxs)(Card_1.Card, __assign({ css: exports.styles, className: "".concat(className, " ").concat(!!onClick ? 'clickeable' : '') }, props, { children: [(0, jsx_runtime_1.jsx)(ActiveIndicator_1.ActiveIndicator, { active: active }, void 0), (0, jsx_runtime_1.jsx)("div", __assign({ onClick: handleClick, className: 'card-content', role: "button" }, { children: (0, jsx_runtime_1.jsx)("div", { children: children }, void 0) }), void 0)] }), void 0));
};
exports.ListCard = ListCard;
exports.ListCard.propTypes = {
    active: prop_types_1.default.bool,
    onClick: prop_types_1.default.func,
    className: prop_types_1.default.string,
    children: prop_types_1.default.node.isRequired,
    clickeable: prop_types_1.default.bool,
};
