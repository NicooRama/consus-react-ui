"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useSteps = void 0;
var react_1 = require("react");
var useSteps = function (initialSteps, _a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.initialNumberStep, initialNumberStep = _c === void 0 ? 1 : _c, _d = _b.onBack, onBack = _d === void 0 ? function (activeStep) { } : _d, _e = _b.onNext, onNext = _e === void 0 ? function (activeStep) { } : _e;
    var _f = (0, react_1.useState)(initialSteps), steps = _f[0], setSteps = _f[1];
    var _g = (0, react_1.useState)(initialNumberStep), activeStep = _g[0], setActiveStep = _g[1];
    var goNext = function () {
        onNext(activeStep);
        setActiveStep(activeStep + 1);
    };
    var goBack = function () {
        onBack(activeStep);
        setActiveStep(activeStep - 1);
    };
    var isFirstStep = activeStep > 1;
    var isLastStep = activeStep === steps.length;
    var stepsCount = steps.length;
    return {
        steps: steps,
        setSteps: setSteps,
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
