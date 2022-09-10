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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
exports.EntityListCard = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var common_1 = require("../../styles/common");
var ConfirmationPopoverButton_1 = require("../popover/ConfirmationPopoverButton");
var IconButton_1 = require("../icon-button/IconButton");
var ListCard_1 = require("../list-card/ListCard");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_1 = require("@emotion/react");
var Container = (0, styled_1.default)(ListCard_1.ListCard)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  cursor: pointer;\n  \n  &:hover {\n    &  > div {\n      .confirmation-popover {\n        .entity-delete-button {\n          visibility: visible;\n          opacity: 1\n        }\n      }\n    }\n  }\n"], ["\n  cursor: pointer;\n  \n  &:hover {\n    &  > div {\n      .confirmation-popover {\n        .entity-delete-button {\n          visibility: visible;\n          opacity: 1\n        }\n      }\n    }\n  }\n"])));
var Content = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  min-height: 38px;\n  display: flex;\n  align-items: center;\n  gap ", "px;\n  \n  .confirmation-popover {\n    margin-left: auto;\n    .entity-delete-button {\n      height: fit-content;\n      visibility: hidden;\n      opacity: 0;\n      transition: visibility 0s, opacity 0.4s linear;\n      &.circle {\n        padding-top: ", "px;\n        padding-bottom: ", "px;\n        padding-left: ", "px;\n        padding-right: ", "px;\n      }\n      &:focus {\n        visibility: visible;\n        opacity: 1;\n      }\n      ", " {\n        visibility:  hidden;\n        opacity: 1;\n      }\n    }\n  }\n"], ["\n  min-height: 38px;\n  display: flex;\n  align-items: center;\n  gap ", "px;\n  \n  .confirmation-popover {\n    margin-left: auto;\n    .entity-delete-button {\n      height: fit-content;\n      visibility: hidden;\n      opacity: 0;\n      transition: visibility 0s, opacity 0.4s linear;\n      &.circle {\n        padding-top: ", "px;\n        padding-bottom: ", "px;\n        padding-left: ", "px;\n        padding-right: ", "px;\n      }\n      &:focus {\n        visibility: visible;\n        opacity: 1;\n      }\n      ", " {\n        visibility:  hidden;\n        opacity: 1;\n      }\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 1;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm - 1;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
}, common_1.mobileMediaQuery);
var EntityListCard = function (_a) {
    var children = _a.children, _b = _a.confirmationRemoveMessage, confirmationRemoveMessage = _b === void 0 ? '¿Estas seguro que queres eliminar?' : _b, onClickRemove = _a.onClickRemove, _c = _a.className, className = _c === void 0 ? "" : _c, props = __rest(_a, ["children", "confirmationRemoveMessage", "onClickRemove", "className"]);
    var theme = (0, react_1.useTheme)();
    var handleRemove = function (event) { return __awaiter(void 0, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = !!onClickRemove;
                    if (!_a) return [3, 2];
                    return [4, onClickRemove(event)];
                case 1:
                    _a = (_b.sent());
                    _b.label = 2;
                case 2:
                    _a;
                    return [2];
            }
        });
    }); };
    return ((0, jsx_runtime_1.jsx)(Container, __assign({ theme: theme, className: className }, props, { children: (0, jsx_runtime_1.jsxs)(Content, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)("div", { children: children }, void 0), !!onClickRemove && (0, jsx_runtime_1.jsx)(ConfirmationPopoverButton_1.ConfirmationPopoverButton, __assign({ message: confirmationRemoveMessage, onAccept: handleRemove, className: 'confirmation-popover' }, { children: function (_a) {
                        var onClick = _a.onClick;
                        return (0, jsx_runtime_1.jsx)(IconButton_1.IconButton, { circle: true, color: "error.normal", icon: free_regular_svg_icons_1.faTrashAlt, onClick: onClick, variant: "secondary", className: 'entity-delete-button' }, void 0);
                    } }), void 0)] }), void 0) }), void 0));
};
exports.EntityListCard = EntityListCard;
exports.EntityListCard.propTypes = {
    className: prop_types_1.default.string,
    children: prop_types_1.default.node.isRequired,
    onClickRemove: prop_types_1.default.func,
};
var templateObject_1, templateObject_2;
