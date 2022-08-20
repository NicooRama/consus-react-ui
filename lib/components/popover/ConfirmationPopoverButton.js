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
exports.ConfirmationPopoverButton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var Popover_1 = require("./Popover");
var react_1 = require("react");
var Button_1 = require("../button/Button");
var LoaderWrapper_1 = require("../loader-wrapper/LoaderWrapper");
var Text_1 = require("../text/Text");
var react_2 = require("@emotion/react");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var IconButton_1 = require("../icon-button/IconButton");
var styled_1 = __importDefault(require("@emotion/styled"));
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var styles = function (theme) { return ({
    backgroundColor: 'white',
    display: 'grid',
    gridGap: theme.spacing.sm,
    '.buttons-panel': {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gridGap: theme.spacing.xs,
        button: {
            width: '100%',
        }
    },
}); };
var StyledPopover = (0, styled_1.default)(Popover_1.Popover)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n"], ["\n"])));
var Header = styled_1.default.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  background-color: white;\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n  border: 1px solid ", ";\n  border-radius: ", "px;\n  padding: ", "px;\n  padding-bottom: 0;\n  border-bottom: 0;\n  \n  svg {\n    margin-left: auto;\n    cursor: pointer;\n  }\n"], ["\n  background-color: white;\n  display: flex;\n  align-items: center;\n  gap: ", "px;\n  border: 1px solid ", ";\n  border-radius: ", "px;\n  padding: ", "px;\n  padding-bottom: 0;\n  border-bottom: 0;\n  \n  svg {\n    margin-left: auto;\n    cursor: pointer;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.border;
}, function (_a) {
    var theme = _a.theme;
    return theme.borderRadius;
}, function (_a) {
    var theme = _a.theme;
    return theme.spacing.sm;
});
var ConfirmationHeader = function (_a) {
    var title = _a.title, onClose = _a.onClose;
    var theme = (0, react_2.useTheme)();
    return (0, jsx_runtime_1.jsxs)(Header, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'xs', weight: 'semiBold' }, { children: title }), void 0), (0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, { icon: free_solid_svg_icons_1.faTimes, onClick: onClose, size: 'sm' }, void 0)] }), void 0);
};
var ConfirmationPopoverButton = function (_a) {
    var _b = _a.header, header = _b === void 0 ? 'Confirmación' : _b, message = _a.message, _c = _a.initialIsOpen, initialIsOpen = _c === void 0 ? false : _c, _d = _a.className, className = _d === void 0 ? "" : _d, onAccept = _a.onAccept, _e = _a.onCancel, onCancel = _e === void 0 ? function () {
    } : _e, _f = _a.positions, positions = _f === void 0 ? ['top', 'bottom', 'left', 'right'] : _f, children = _a.children, props = __rest(_a, ["header", "message", "initialIsOpen", "className", "onAccept", "onCancel", "positions", "children"]);
    var _g = (0, react_1.useState)(initialIsOpen), isOpen = _g[0], setIsOpen = _g[1];
    var _h = (0, react_1.useState)(false), isAccepting = _h[0], setIsAccepting = _h[1];
    var _j = (0, react_1.useState)(false), isCanceling = _j[0], setIsCanceling = _j[1];
    var closeModal = function () { return setIsOpen(false); };
    var handleAccept = function (event) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    setIsAccepting(true);
                    return [4, onAccept(event)];
                case 1:
                    _a.sent();
                    setIsAccepting(false);
                    closeModal();
                    return [2];
            }
        });
    }); };
    var handleCancel = function (event) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    setIsCanceling(true);
                    return [4, onCancel(event)];
                case 1:
                    _a.sent();
                    closeModal();
                    setIsCanceling(false);
                    return [2];
            }
        });
    }); };
    var popoverContent = ((0, jsx_runtime_1.jsxs)("div", __assign({ className: className, css: styles }, { children: [(0, jsx_runtime_1.jsx)(Text_1.Text, __assign({ size: 'xs' }, { children: message }), void 0), (0, jsx_runtime_1.jsxs)("div", __assign({ className: 'buttons-panel' }, { children: [(0, jsx_runtime_1.jsx)(LoaderWrapper_1.LoaderWrapper, __assign({ loading: isCanceling, size: 28, center: true }, { children: (0, jsx_runtime_1.jsx)(Button_1.Button, __assign({ color: 'gray.darken', variant: 'tertiary', onClick: handleCancel }, { children: "Cancelar" }), void 0) }), void 0), (0, jsx_runtime_1.jsx)(LoaderWrapper_1.LoaderWrapper, __assign({ loading: isAccepting, size: 28, center: true }, { children: (0, jsx_runtime_1.jsx)(Button_1.Button, __assign({ color: 'error.normal', onClick: handleAccept }, { children: "Eliminar" }), void 0) }), void 0)] }), void 0)] }), void 0));
    var onClick = function () { return setIsOpen(!isOpen); };
    return ((0, jsx_runtime_1.jsx)(StyledPopover, __assign({ isOpen: isOpen, header: function (_a) {
            var onClose = _a.onClose;
            return (0, jsx_runtime_1.jsx)(ConfirmationHeader, { title: header, onClose: onClose }, void 0);
        }, content: popoverContent, positions: positions, onClose: closeModal, contentStyles: { borderTop: 0 } }, props, { children: (0, jsx_runtime_1.jsx)("span", __assign({ className: className }, { children: !!children ? children({ onClick: onClick }) :
                (0, jsx_runtime_1.jsx)(IconButton_1.IconButton, { circle: true, color: "error.normal", icon: free_regular_svg_icons_1.faTrashAlt, onClick: onClick, variant: "secondary" }, void 0) }), void 0) }), void 0));
};
exports.ConfirmationPopoverButton = ConfirmationPopoverButton;
exports.ConfirmationPopoverButton.propTypes = {
    className: prop_types_1.default.string,
    onAccept: prop_types_1.default.func.isRequired,
    onCancel: prop_types_1.default.func,
    message: prop_types_1.default.string.isRequired,
    header: prop_types_1.default.node,
    initialOpen: prop_types_1.default.bool,
};
var templateObject_1, templateObject_2;
