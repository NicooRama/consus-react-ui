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
exports.PlusPopoverButtonForm = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Popover_1 = require("./Popover");
var PlusButton_1 = require("../icon-button/PlusButton");
var react_1 = require("react");
var PlusPopoverButtonForm = function (_a) {
    var header = _a.header, children = _a.children, _b = _a.initialOpen, initialOpen = _b === void 0 ? false : _b, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.positions, positions = _d === void 0 ? ['top', 'bottom', 'left', 'right'] : _d, onClose = _a.onClose, props = __rest(_a, ["header", "children", "initialOpen", "className", "positions", "onClose"]);
    var _e = (0, react_1.useState)(initialOpen), isOpen = _e[0], setIsOpen = _e[1];
    var closeModal = function () { return setIsOpen(false); };
    return ((0, jsx_runtime_1.jsx)(Popover_1.Popover, __assign({ isOpen: isOpen, header: header, content: children({ closeModal: closeModal }), positions: positions, onClose: onClose }, props, { children: (0, jsx_runtime_1.jsx)("div", __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(PlusButton_1.PlusButton, { onClick: function () { return setIsOpen(!isOpen); }, mini: true, circle: true }, void 0) }), void 0) }), void 0));
};
exports.PlusPopoverButtonForm = PlusPopoverButtonForm;
exports.PlusPopoverButtonForm.propTypes = {
    className: prop_types_1.default.string,
    header: prop_types_1.default.node,
    children: prop_types_1.default.any.isRequired,
    initialOpen: prop_types_1.default.bool,
};
//# sourceMappingURL=PlusPopoverButtonForm.js.map