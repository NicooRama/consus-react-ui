"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActiveIndicator = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var styles = function (theme) { return ({
    height: "auto",
    backgroundColor: "white",
    width: "4px",
    marginLeft: "4px",
    marginBottom: "4px",
    marginTop: "4px",
    borderRadius: "50px",
    '&.active': {
        backgroundColor: theme.colors.primary,
    }
}); };
var ActiveIndicator = function (_a) {
    var _b = _a.active, active = _b === void 0 ? false : _b, _c = _a.className, className = _c === void 0 ? "" : _c;
    return ((0, jsx_runtime_1.jsx)("div", { css: styles, className: "".concat(active ? 'active' : '', " ").concat(className), "data-testid": 'active-indicator-test' }, void 0));
};
exports.ActiveIndicator = ActiveIndicator;
exports.ActiveIndicator.propTypes = {
    className: prop_types_1.default.string,
};
//# sourceMappingURL=ActiveIndicator.js.map