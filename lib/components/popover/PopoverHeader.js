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
exports.PopoverHeader = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function (theme) { return ({
    borderTop: "1px solid ".concat(theme.colors.border),
    borderLeft: "1px solid ".concat(theme.colors.border),
    borderRight: "1px solid ".concat(theme.colors.border),
    borderTopRightRadius: theme.borderRadius,
    borderTopLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs,
    backgroundColor: theme.colors.primary,
}); };
var PopoverHeader = function (_a) {
    var children = _a.children;
    return ((0, jsx_runtime_1.jsx)("div", __assign({ css: styles }, { children: children }), void 0));
};
exports.PopoverHeader = PopoverHeader;
exports.PopoverHeader.propTypes = {
    children: prop_types_1.default.node.isRequired,
};
//# sourceMappingURL=PopoverHeader.js.map