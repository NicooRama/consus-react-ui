"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Spacing = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
exports.Spacing = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  margin-bottom: ", "px;\n"], ["\n  margin-bottom: ", "px;\n"])), function (_a) {
    var theme = _a.theme, _b = _a.spacing, spacing = _b === void 0 ? 'sm' : _b;
    return theme.spacing[spacing];
});
var templateObject_1;
//# sourceMappingURL=Spacing.js.map