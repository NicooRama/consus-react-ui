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
exports.DraggableCard = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Card_1 = require("../../card/Card");
var styles = function () { return ({
    cursor: 'grab'
}); };
var DraggableCard = function (_a) {
    var _b = _a.onClick, onClick = _b === void 0 ? function () { } : _b, _c = _a.onWheelClick, onWheelClick = _c === void 0 ? function () { } : _c, children = _a.children, dragId = _a.dragId, _d = _a.className, className = _d === void 0 ? "" : _d, props = __rest(_a, ["onClick", "onWheelClick", "children", "dragId", "className"]);
    var onDragStart = function (event) {
        event.dataTransfer.setData("id", dragId);
    };
    var onMouseDown = function (event) {
        if (event.nativeEvent.button === 1) {
            onWheelClick();
        }
    };
    return ((0, jsx_runtime_1.jsx)(Card_1.Card, __assign({ css: styles, className: "draggable-card ".concat(className), id: dragId, onDragStart: onDragStart, onTouchStart: onDragStart, onClick: onClick, onMouseDown: onMouseDown, draggable: true }, props, { children: children }), void 0));
};
exports.DraggableCard = DraggableCard;
exports.DraggableCard.propTypes = {
    dragId: prop_types_1.default.string.isRequired,
    className: prop_types_1.default.string,
    children: prop_types_1.default.node.isRequired,
    onClick: prop_types_1.default.func,
    onWheelClick: prop_types_1.default.func,
};
exports.DraggableCard.defaultProps = {};
