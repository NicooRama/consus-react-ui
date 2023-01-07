"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSteps = void 0;
var react_1 = require("react");
var useSteps = function (steps, initialNumberStep) {
    if (initialNumberStep === void 0) { initialNumberStep = 1; }
    var _a = (0, react_1.useState)(initialNumberStep), activeStep = _a[0], setActiveStep = _a[1];
    var goNext = function () {
        setActiveStep(activeStep + 1);
    };
    var goBack = function () {
        setActiveStep(activeStep - 1);
    };
    var isFirstStep = activeStep > 1;
    var isLastStep = activeStep === steps.length;
    var stepsCount = steps.length;
    return {
        steps: steps,
        activeStep: activeStep,
        goNext: goNext,
        goBack: goBack,
        setActiveStep: setActiveStep,
        isFirstStep: isFirstStep,
        isLastStep: isLastStep,
        stepsCount: stepsCount,
    };
};
exports.useSteps = useSteps;
