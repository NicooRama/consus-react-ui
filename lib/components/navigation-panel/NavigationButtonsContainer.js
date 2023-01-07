"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavigationButtonsContainer = void 0;
var styled_1 = __importDefault(require("@emotion/styled"));
var common_1 = require("../../styles/common");
exports.NavigationButtonsContainer = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: grid;\n  grid-template-columns: 200px auto 200px;\n  align-items: center;\n\n  ", " {\n    grid-template-columns: 1fr;\n    grid-gap: ", "px;\n  }\n"], ["\n  display: grid;\n  grid-template-columns: 200px auto 200px;\n  align-items: center;\n\n  ", " {\n    grid-template-columns: 1fr;\n    grid-gap: ", "px;\n  }\n"])), common_1.mobileMediaQuery, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var templateObject_1;
