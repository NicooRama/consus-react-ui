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
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeControlForObjectArray = exports.makeControlForRender = exports.routerDecorator = exports.parseArgs = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_router_dom_1 = require("react-router-dom");
var parseArgs = function (args) {
    var parsed = __assign({}, args);
    delete parsed.abortSignal;
    delete parsed.applyLoaders;
    delete parsed.canvasElement;
    delete parsed.component;
    delete parsed.componentId;
    delete parsed.initialArgs;
    delete parsed.originalStoryFn;
    delete parsed.playFunction;
    delete parsed.subcomponents;
    delete parsed.unboundStoryFn;
    delete parsed.undecoratedStoryFn;
    return parsed;
};
exports.parseArgs = parseArgs;
var routerDecorator = function (Story) { return ((0, jsx_runtime_1.jsx)(react_router_dom_1.BrowserRouter, { children: (0, jsx_runtime_1.jsx)(Story, {}, void 0) }, void 0)); };
exports.routerDecorator = routerDecorator;
function range(start, end) {
    return Array(end - start + 1).fill("").map(function (_, idx) { return start + idx; });
}
var makeControlForRender = function (item, key) { return ({
    options: Object.keys(item),
    defaultValue: key,
    control: { type: 'select' },
}); };
exports.makeControlForRender = makeControlForRender;
var makeControlForObjectArray = function (items, key, type, defaultValue) {
    if (type === void 0) { type = 'select'; }
    if (defaultValue === void 0) { defaultValue = null; }
    return {
        options: range(0, items.length - 1),
        mapping: items,
        control: {
            type: type,
            labels: items.reduce(function (acumm, value, index) {
                acumm[index] = value[key];
                return acumm;
            }, {}),
        },
        defaultValue: defaultValue,
    };
};
exports.makeControlForObjectArray = makeControlForObjectArray;
//# sourceMappingURL=storybook.utils.js.map