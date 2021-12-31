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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Collapse = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_collapse_1 = require("react-collapse");
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var Subtitle_1 = require("../typographic/subtitle/Subtitle");
var styles = function (theme) { return ({}); };
var Collapse = function (_a) {
    var Title = _a.title, children = _a.children, _b = _a.initialOpen, initialOpen = _b === void 0 ? true : _b, _c = _a.className, className = _c === void 0 ? "" : _c;
    var _d = (0, react_1.useState)(initialOpen), isOpened = _d[0], setOpened = _d[1];
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: className }, { children: [(0, jsx_runtime_1.jsx)(ButtonWrapper_1.ButtonWrapper, __assign({ className: "collapse-title ".concat(isOpened ? 'opened' : 'closed'), onClick: function () { return setOpened(!isOpened); } }, { children: js_utils_1.StrUtils.isString(Title) ? (0, jsx_runtime_1.jsx)(Subtitle_1.Subtitle, { children: Title }, void 0) : (0, jsx_runtime_1.jsx)(Title, {}, void 0) }), void 0), (0, jsx_runtime_1.jsx)(react_collapse_1.Collapse, __assign({ isOpened: isOpened }, { children: children }), void 0)] }), void 0));
};
exports.Collapse = Collapse;
exports.Collapse.propTypes = {
    title: prop_types_1.default.node.isRequired,
    initialOpen: prop_types_1.default.bool,
    children: prop_types_1.default.node.isRequired,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=Collapse.js.map