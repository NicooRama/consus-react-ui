"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Divider = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function (theme) { return ({
    borderBottom: theme.border,
    width: '100%'
}); };
var Divider = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b;
    return ((0, jsx_runtime_1.jsx)("div", { css: styles, className: className }, void 0));
};
exports.Divider = Divider;
exports.Divider.propTypes = {
    className: prop_types_1.default.string,
};
//# sourceMappingURL=Divider.js.map