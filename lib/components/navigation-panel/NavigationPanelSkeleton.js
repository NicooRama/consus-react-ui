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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavigationPanelSkeleton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var NavigationButtonsContainer_1 = require("./NavigationButtonsContainer");
var skeletons_1 = require("../skeletons");
var react_1 = require("@emotion/react");
var StyledSkeletonText = (0, styled_1.default)(skeletons_1.SkeletonText)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  margin: 0 auto;\n  width: 100px;\n"], ["\n  margin: 0 auto;\n  width: 100px;\n"])));
var ButtonNextSkeleton = (0, styled_1.default)(skeletons_1.SkeletonButton)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n    margin-left: auto;\n"], ["\n    margin-left: auto;\n"])));
var NavigationPanelSkeleton = function () {
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)(NavigationButtonsContainer_1.NavigationButtonsContainer, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(skeletons_1.SkeletonButton, { height: '44px', width: '84px', theme: theme }, void 0), (0, jsx_runtime_1.jsx)(StyledSkeletonText, { theme: theme }, void 0), (0, jsx_runtime_1.jsx)(ButtonNextSkeleton, { height: '44px', width: '94px', theme: theme }, void 0)] }), void 0));
};
exports.NavigationPanelSkeleton = NavigationPanelSkeleton;
var templateObject_1, templateObject_2;
