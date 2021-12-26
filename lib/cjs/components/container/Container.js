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
exports.Container = void 0;
var jsx_runtime_1 = require("react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function (theme) { return ({
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
    maxWidth: 1128,
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
}); };
var Container = function (_a) {
    var children = _a.children, _b = _a.className, className = _b === void 0 ? "" : _b;
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles, className: className }, { children: children }), void 0));
};
exports.Container = Container;
exports.Container.propTypes = {
    children: prop_types_1.default.node.isRequired,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=Container.js.map