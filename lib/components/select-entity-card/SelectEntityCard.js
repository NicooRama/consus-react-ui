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
exports.SelectEntityCard = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var styled_1 = __importDefault(require("@emotion/styled"));
var prop_types_1 = __importDefault(require("prop-types"));
var common_1 = require("../../styles/common");
var Card_1 = require("../card/Card");
var Text_1 = require("../text/Text");
var StyledCard = (0, styled_1.default)(Card_1.Card)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  &.select-entity-card {\n    display: flex;\n    height: 200px;\n\n    ", " {\n      height: fill-available;\n    }    \n  }\n\n  .select-description {\n    margin: auto\n  }\n"], ["\n  &.select-entity-card {\n    display: flex;\n    height: 200px;\n\n    ", " {\n      height: fill-available;\n    }    \n  }\n\n  .select-description {\n    margin: auto\n  }\n"])), common_1.mobileMediaQuery);
var styles = function () {
    var _a;
    return ({
        '&.select-entity-card': (_a = {
                display: 'flex',
                height: 200
            },
            _a[common_1.mobileMediaQuery] = {
                height: 'fill-available',
            },
            _a),
        '.select-description': {
            margin: 'auto'
        }
    });
};
var SelectEntityCard = function (_a) {
    var _b = _a.className, className = _b === void 0 ? "" : _b, text = _a.text, props = __rest(_a, ["className", "text"]);
    return ((0, jsx_runtime_1.jsx)(StyledCard, __assign({ className: "select-entity-card ".concat(className) }, props, { children: (0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'md', className: 'select-description', color: 'fade' }, { children: text }), void 0) }), void 0));
};
exports.SelectEntityCard = SelectEntityCard;
exports.SelectEntityCard.propTypes = {
    text: prop_types_1.default.string.isRequired,
    className: prop_types_1.default.string,
};
var templateObject_1;
