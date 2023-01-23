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
exports.CardFooter = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var react_router_dom_1 = require("react-router-dom");
var react_1 = require("react");
var Loader_1 = require("../loader/Loader");
var Button_1 = require("../button/Button");
var IconButton_1 = require("../icon-button/IconButton");
var ConfirmationPopoverButton_1 = require("../popover/ConfirmationPopoverButton");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_2 = require("@emotion/react");
var EditButton_1 = require("../icon-button/EditButton");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  padding: ", "px ", "px;\n  background-color: #F2F2F2;\n  border-top: ", ";\n"], ["\n  display: flex;\n  gap: ", "px;\n  padding: ", "px ", "px;\n  background-color: #F2F2F2;\n  border-top: ", ";\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.lg;
}, function (_a) {
    var theme = _a.theme;
    return theme.border;
});
var ButtonsContainer = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  margin-left: auto;\n  display: flex;\n  gap: ", "px;\n"], ["\n  margin-left: auto;\n  display: flex;\n  gap: ", "px;\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
});
var CardFooter = function (_a) {
    var onActionClick = _a.onActionClick, actionText = _a.actionText, editLink = _a.editLink, editTitle = _a.editTitle, removeTitle = _a.removeTitle, onClickRemove = _a.onClickRemove, confirmationRemoveMessage = _a.confirmationRemoveMessage, _b = _a.showActionButton, showActionButton = _b === void 0 ? false : _b, _c = _a.showRemoveButton, showRemoveButton = _c === void 0 ? true : _c, _d = _a.showEditButton, showEditButton = _d === void 0 ? true : _d, _e = _a.className, className = _e === void 0 ? "" : _e, props = __rest(_a, ["onActionClick", "actionText", "editLink", "editTitle", "removeTitle", "onClickRemove", "confirmationRemoveMessage", "showActionButton", "showRemoveButton", "showEditButton", "className"]);
    var theme = (0, react_2.useTheme)();
    var _f = (0, react_1.useState)(false), loading = _f[0], setLoading = _f[1];
    var handleRemove = function () { return __awaiter(void 0, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _a = !!onClickRemove;
                    if (!_a) return [3, 2];
                    return [4, onClickRemove()];
                case 1:
                    _a = (_b.sent());
                    _b.label = 2;
                case 2:
                    _a;
                    return [2];
            }
        });
    }); };
    var handleActionClick = function () { return __awaiter(void 0, void 0, void 0, function () {
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    setLoading(true);
                    _a = !!onActionClick;
                    if (!_a) return [3, 2];
                    return [4, onActionClick()];
                case 1:
                    _a = (_b.sent());
                    _b.label = 2;
                case 2:
                    _a;
                    setLoading(false);
                    return [2];
            }
        });
    }); };
    return ((0, jsx_runtime_1.jsxs)(Container, __assign({ className: className, theme: theme }, props, { children: [(showActionButton && !!onActionClick) && (loading ? (0, jsx_runtime_1.jsx)(Loader_1.Loader, {}, void 0) : (0, jsx_runtime_1.jsx)(Button_1.Button, __assign({ onClick: handleActionClick }, { children: actionText }), void 0)), (0, jsx_runtime_1.jsxs)(ButtonsContainer, __assign({ theme: theme }, { children: [showEditButton && (0, jsx_runtime_1.jsx)(react_router_dom_1.Link, __assign({ to: editLink }, { children: (0, jsx_runtime_1.jsx)(EditButton_1.EditButton, { circle: true, title: editTitle, variant: 'secondary', onClick: function () { } }, void 0) }), void 0), showRemoveButton &&
                        (0, jsx_runtime_1.jsx)(ConfirmationPopoverButton_1.ConfirmationPopoverButton, __assign({ message: confirmationRemoveMessage, onAccept: handleRemove, className: 'confirmation-popover' }, { children: function (_a) {
                                var onClick = _a.onClick;
                                return (0, jsx_runtime_1.jsx)(IconButton_1.IconButton, { circle: true, color: "error.normal", icon: free_regular_svg_icons_1.faTrashAlt, onClick: onClick, variant: "secondary", title: removeTitle, className: 'remove-button' }, void 0);
                            } }), void 0)] }), void 0)] }), void 0));
};
exports.CardFooter = CardFooter;
var templateObject_1, templateObject_2;
