"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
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
exports.NavigationPanel = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var NavigationButtonsContainer_1 = require("./NavigationButtonsContainer");
var Button_1 = require("../button/Button");
var common_1 = require("../../styles/common");
var LoaderWrapper_1 = require("../loader-wrapper/LoaderWrapper");
var react_1 = require("@emotion/react");
var Text_1 = require("../text/Text");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  margin-bottom: ", "px;\n"], ["\n  margin-bottom: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.lg;
});
var PrevButton = (0, styled_1.default)(Button_1.Button)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  width: fit-content;\n\n  ", " {\n    width: 100%;\n  }\n"], ["\n  width: fit-content;\n\n  ", " {\n    width: 100%;\n  }\n"])), common_1.mobileMediaQuery);
var StepsText = (0, styled_1.default)(Text_1.Text)(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  width: 100%;\n  text-align: center;\n"], ["\n  width: 100%;\n  text-align: center;\n"])));
var NextButton = (0, styled_1.default)(Button_1.Button)(templateObject_4 || (templateObject_4 = __makeTemplateObject(["\n  width: fit-content;\n  justify-self: end;\n\n  ", " {\n    width: 100%;\n  }\n"], ["\n  width: fit-content;\n  justify-self: end;\n\n  ", " {\n    width: 100%;\n  }\n"])), common_1.mobileMediaQuery);
var StyledLoaderWrapper = (0, styled_1.default)(LoaderWrapper_1.LoaderWrapper)(templateObject_5 || (templateObject_5 = __makeTemplateObject(["\n  width: fit-content;\n  margin-left: auto;\n\n  ", " {\n    width: 100%;\n  }\n"], ["\n  width: fit-content;\n  margin-left: auto;\n\n  ", " {\n    width: 100%;\n  }\n"])), common_1.mobileMediaQuery);
var NavigationPanel = function (_a) {
    var _b = _a.showPrev, showPrev = _b === void 0 ? true : _b, _c = _a.prevText, prevText = _c === void 0 ? 'Anterior' : _c, _d = _a.nextText, nextText = _d === void 0 ? 'Siguiente' : _d, actualStep = _a.actualStep, totalSteps = _a.totalSteps, isSubmitting = _a.isSubmitting, _e = _a.onBack, onBack = _e === void 0 ? function () {
    } : _e, onNext = _a.onNext, props = __rest(_a, ["showPrev", "prevText", "nextText", "actualStep", "totalSteps", "isSubmitting", "onBack", "onNext"]);
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ theme: theme }, props, { children: (0, jsx_runtime_1.jsxs)(NavigationButtonsContainer_1.NavigationButtonsContainer, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(PrevButton, __assign({ onClick: onBack, disabled: !showPrev, theme: theme }, { children: prevText }), void 0), (0, jsx_runtime_1.jsxs)(StepsText, __assign({ size: 'xs', theme: theme }, { children: ["Paso ", actualStep, " de ", totalSteps] }), void 0), (0, jsx_runtime_1.jsx)(StyledLoaderWrapper, __assign({ loading: isSubmitting, size: 32 }, { children: (0, jsx_runtime_1.jsx)(NextButton, __assign({ onClick: onNext, type: 'submit', theme: theme }, { children: nextText }), void 0) }), void 0)] }), void 0) }), void 0));
};
exports.NavigationPanel = NavigationPanel;
var templateObject_1, templateObject_2, templateObject_3, templateObject_4, templateObject_5;
