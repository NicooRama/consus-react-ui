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
exports.TypographicPropTypes = exports.Text = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var types_1 = require("../../types");
var prop_types_1 = __importDefault(require("prop-types"));
var TextColorEnum;
(function (TextColorEnum) {
    TextColorEnum["fade"] = "fade";
    TextColorEnum["solid"] = "solid";
})(TextColorEnum || (TextColorEnum = {}));
;
var styles = function (size, weight, color) { return function (theme) {
    return ({
        margin: 0,
        fontSize: theme.font.size[size],
        fontWeight: theme.font.weight[weight],
        color: theme.colors.typographic[color],
    });
}; };
var Text = function (_a) {
    var _b = _a.tag, Tag = _b === void 0 ? "p" : _b, _c = _a.size, size = _c === void 0 ? "sm" : _c, _d = _a.weight, weight = _d === void 0 ? 'regular' : _d, _e = _a.color, color = _e === void 0 ? "solid" : _e, children = _a.children, className = _a.className, props = __rest(_a, ["tag", "size", "weight", "color", "children", "className"]);
    return ((0, jsx_runtime_1.jsx)(Tag, __assign({ css: styles(size, weight, color, variant), className: "".concat(size, " color-").concat(color, " ").concat(className) }, props, { children: children }), void 0));
};
exports.Text = Text;
exports.TypographicPropTypes = {
    size: prop_types_1.default.oneOf(Object.values(types_1.MeasureEnum)),
    weight: prop_types_1.default.oneOf(Object.values(types_1.WeightEnum)),
    color: prop_types_1.default.oneOf(Object.values(TextColorEnum)),
    children: prop_types_1.default.string.isRequired,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=Text.js.map