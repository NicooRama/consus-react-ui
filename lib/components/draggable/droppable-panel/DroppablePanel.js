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
exports.DroppablePanel = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var onDragOver = function (event) { return event.preventDefault(); };
var DroppablePanel = function (_a) {
    var onDrop = _a.onDrop, children = _a.children, _b = _a.className, className = _b === void 0 ? '' : _b, props = __rest(_a, ["onDrop", "children", "className"]);
    var handleDrop = function (event) {
        var id = event.dataTransfer.getData("id");
        onDrop(event, id);
    };
    return ((0, jsx_runtime_1.jsx)("div", __assign({ className: "droppable-panel ".concat(className), onDragOver: onDragOver, onDrop: handleDrop }, props, { children: children }), void 0));
};
exports.DroppablePanel = DroppablePanel;
exports.DroppablePanel.propTypes = {
    className: prop_types_1.default.string,
    onDrop: prop_types_1.default.func.isRequired,
    children: prop_types_1.default.node.isRequired,
};
