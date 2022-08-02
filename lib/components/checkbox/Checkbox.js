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
exports.Checkbox = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var icons_1 = require("../icon/icons");
var Icon_1 = require("../icon/Icon");
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var react_1 = require("react");
var styles = function (theme) {
    var colors = theme.colors;
    return {
        fontSize: 16,
        color: colors.primary.normal,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        '&.have-children .icon': {
            marginRight: 10,
        },
        '&.disabled .square': {
            backgroundColor: colors.disabled,
        },
        '.icon': {
            borderRadius: 4,
            border: "1px solid ".concat(colors.inputs.border),
            width: 20,
            height: 20,
            cursor: 'pointer',
            path: {
                fill: "".concat(colors.primary.normal),
            },
            '&:focus': {
                borderColor: theme.colors.primary.normal,
            }
        },
        '.check-label': {
            color: colors.text,
            textAlign: 'left'
        },
        '&.disabled .icon': {
            cursor: 'default',
            path: {
                fill: "".concat(colors.disabled),
            },
        },
    };
};
var Checkbox = function (_a) {
    var _b = _a.checked, checked = _b === void 0 ? false : _b, _c = _a.disabled, disabled = _c === void 0 ? false : _c, children = _a.children, _d = _a.onChange, onChange = _d === void 0 ? function () {
    } : _d, _e = _a.className, className = _e === void 0 ? "" : _e, _f = _a.handleLabelClick, handleLabelClick = _f === void 0 ? true : _f, iconProps = _a.iconProps, props = __rest(_a, ["checked", "disabled", "children", "onChange", "className", "handleLabelClick", "iconProps"]);
    var _g = (0, react_1.useState)(checked), checkedState = _g[0], setChecked = _g[1];
    (0, react_1.useEffect)(function () {
        setChecked(checked);
    }, [checked]);
    var toggleCheck = function (e) {
        e.stopPropagation();
        e.preventDefault();
        if (!disabled) {
            onChange(!checkedState);
            setChecked(!checkedState);
        }
    };
    var toggleLabel = handleLabelClick ? toggleCheck : function (e) {
    };
    return ((0, jsx_runtime_1.jsxs)(ButtonWrapper_1.ButtonWrapper, __assign({ "data-testid": 'checkbox', type: "button", css: styles, className: "".concat(className, "  ").concat(disabled ? 'disabled' : '', " ").concat(checkedState ? 'checked' : '', " ").concat(!!children ? 'have-children' : ''), onClick: toggleLabel }, props, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ className: "icon", onClick: toggleCheck }, { children: checkedState &&
                    (0, jsx_runtime_1.jsx)(Icon_1.Icon, __assign({ "data-testid": "check-icon", icon: icons_1.icons.check, width: 18, height: 18 }, iconProps), void 0) }), void 0), (0, jsx_runtime_1.jsx)("div", __assign({ "data-testid": 'check-label', className: 'check-label', onClick: toggleLabel }, { children: children }), void 0)] }), void 0));
};
exports.Checkbox = Checkbox;
exports.Checkbox.propTypes = {
    checked: prop_types_1.default.bool,
    disabled: prop_types_1.default.bool,
    children: prop_types_1.default.node,
    onChange: prop_types_1.default.func,
    className: prop_types_1.default.string,
    handleLabelClick: prop_types_1.default.bool,
};
