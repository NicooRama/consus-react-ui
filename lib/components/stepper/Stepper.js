"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stepper = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var Step_1 = require("./Step");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n"], ["\n  display: flex;\n"])));
var calculateAlignment = function (index, totalSteps) {
    if (index === 0)
        return 'start';
    if (index === totalSteps - 1)
        return 'end';
    return 'center';
};
var calculateStatus = function (index, activeStep) {
    if (index < activeStep - 1) {
        return 'completed';
    }
    if (index === activeStep - 1) {
        return 'actual';
    }
    return 'uncompleted';
};
var Stepper = function (_a) {
    var steps = _a.steps, activeStep = _a.activeStep, onClick = _a.onClick;
    return ((0, jsx_runtime_1.jsx)(Container, { children: steps.map(function (step, index) {
            var status = calculateStatus(index, activeStep);
            return (0, jsx_runtime_1.jsx)(Step_1.Step, { title: step.title, alignment: calculateAlignment(index, steps.length), status: calculateStatus(index, activeStep), number: index + 1, onClick: status === 'completed' ? (function () { return onClick(index + 1); }) : undefined }, step.title);
        }) }, void 0));
};
exports.Stepper = Stepper;
var templateObject_1;
