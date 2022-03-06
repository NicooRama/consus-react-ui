"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Spacing = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styles = function (size) { return function (theme) { return ({
    marginBottom: theme.spacing[size],
}); }; };
var Spacing = function (_a) {
    var _b = _a.size, size = _b === void 0 ? 'sm' : _b;
    return ((0, jsx_runtime_1.jsx)("div", { css: styles(size) }, void 0));
};
exports.Spacing = Spacing;
//# sourceMappingURL=Spacing.js.map