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
exports.Select = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_1 = require("react");
var js_utils_1 = require("@consus/js-utils");
var react_fontawesome_1 = require("@fortawesome/react-fontawesome");
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var optionsStyles_1 = require("./optionsStyles");
var ButtonWrapper_1 = require("../button-wrapper/ButtonWrapper");
var keycode_1 = __importDefault(require("keycode"));
var js_utils_2 = require("@consus/js-utils");
var styles = function (theme) {
    var minHeight = theme.font.size.sm;
    var baseStyles = {
        border: "solid 1px ".concat(theme.colors.inputs.border),
        borderRadius: theme.inputs.borderRadius,
        cursor: 'pointer',
        width: 'inherit',
        backgroundColor: 'white',
        position: 'relative',
        color: theme.colors.typographic.solid,
    };
    var defaultOptionsStyles = (0, optionsStyles_1.optionsStyles)(theme);
    var defaultOptionStyles = (0, optionsStyles_1.optionStyles)(theme);
    var fieldBaseStyles = {
        options: __assign(__assign({}, defaultOptionsStyles), { div: {
                width: 'inherit',
            }, '.option': __assign({}, defaultOptionStyles) }),
    };
    return {
        position: 'relative',
        width: '-webkit-fill-available',
        '&.fix-firefox': {
            width: '-moz-available',
        },
        '.content': {
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            lineHeight: "".concat(minHeight - 3, "px"),
            '.placeholder': {
                color: theme.colors.inputs.placeholder,
                fontSize: theme.font.size.xs,
            },
            '.selected-item': {
                display: 'flex',
            }
        },
        '.select': __assign(__assign({}, baseStyles), { boxSizing: 'content-box', padding: theme.spacing.sm, paddingRight: 35, fontSize: theme.font.size.xs, display: 'flex', alignItems: 'center', minHeight: minHeight, '&:focus': {
                borderColor: theme.colors.primary.normal,
                '& + .options': {
                    borderColor: theme.colors.primary.normal,
                }
            }, svg: {
                position: 'absolute',
                top: '30%',
                right: '12px',
                path: {
                    fill: theme.colors.primary.normal,
                }
            } }),
        '.options': __assign(__assign({}, fieldBaseStyles.options), { position: 'absolute', zIndex: 5 }),
    };
};
var Select = function (_a) {
    var className = _a.className, _b = _a.pretext, pretext = _b === void 0 ? '' : _b, items = _a.items, selected = _a.selected, placeholder = _a.placeholder, onChange = _a.onChange, onClick = _a.onClick, render = _a.render, id = _a.id, props = __rest(_a, ["className", "pretext", "items", "selected", "placeholder", "onChange", "onClick", "render", "id"]);
    var _c = (0, react_1.useState)(false), showOptions = _c[0], setShowOptions = _c[1];
    var _d = (0, react_1.useState)(selected), selectedItem = _d[0], setSelectedItem = _d[1];
    var ref = (0, react_1.useRef)({});
    (0, react_1.useEffect)(function () {
        setSelectedItem(selected);
    }, [selected]);
    var selectItem = function (item) {
        setSelectedItem(item);
        setShowOptions(false);
        onChange(item);
    };
    var onSelectClick = function () {
        onClick(!showOptions);
        setShowOptions(!showOptions);
    };
    var normalizedDisplay = (0, js_utils_1.normalizeDisplay)(render);
    var selectHandleKey = function (e) {
        if (keycode_1.default.codes.down === e.keyCode) {
            if (!showOptions) {
                setShowOptions(true);
                return;
            }
            if (items.length > 0) {
                ref.current[0].focus();
            }
        }
    };
    var optionHandleKey = function (index) { return function (e) {
        if (keycode_1.default.codes.down === e.keyCode) {
            if ((0, js_utils_2.isLastElement)(items, index)) {
                setShowOptions(false);
                return;
            }
            ref.current[index + 1].focus();
            return;
        }
        if (keycode_1.default.codes.up === e.keyCode && index > 0) {
            ref.current[index - 1].focus();
            return;
        }
        if ((0, js_utils_2.isLastElement)(items, index) && keycode_1.default.codes.tab === e.keyCode) {
            setShowOptions(false);
        }
    }; };
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: "".concat(className, " fix-firefox"), id: id }, props, { children: [(0, jsx_runtime_1.jsx)(ButtonWrapper_1.ButtonWrapper, __assign({ role: 'button', className: "select ".concat(showOptions ? 'focus' : ''), onClick: onSelectClick, onKeyDown: selectHandleKey, type: 'button' }, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ className: "content" }, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ className: selectedItem === null ? 'placeholder' : '' }, { children: selectedItem === null ? placeholder : (0, jsx_runtime_1.jsxs)("div", __assign({ className: 'selected-item' }, { children: [(0, jsx_runtime_1.jsx)("div", { children: pretext }, void 0), normalizedDisplay(selectedItem)] }), void 0) }), void 0), (0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, { icon: free_solid_svg_icons_1.faChevronDown }, void 0)] }), void 0) }), void 0), showOptions && ((0, jsx_runtime_1.jsx)("div", __assign({ "data-testid": 'select-options', className: "options" }, { children: items.map(function (item, index) { return ((0, jsx_runtime_1.jsx)(ButtonWrapper_1.ButtonWrapper, __assign({ "data-testid": "option-".concat(index), role: 'button', className: "option", onClick: function () { return selectItem(item); }, buttonRef: function (buttonRef) { return ref.current[index] = buttonRef; }, onKeyDown: optionHandleKey(index), type: 'button' }, { children: normalizedDisplay(item) }), index)); }) }), void 0))] }), void 0));
};
exports.Select = Select;
exports.Select.propTypes = {
    className: prop_types_1.default.string,
    pretext: prop_types_1.default.string,
    placeholder: prop_types_1.default.string,
    items: prop_types_1.default.arrayOf(prop_types_1.default.any),
    selected: prop_types_1.default.any,
    onChange: prop_types_1.default.func,
    onClick: prop_types_1.default.func,
    render: prop_types_1.default.oneOfType([prop_types_1.default.string, prop_types_1.default.func]),
    id: prop_types_1.default.string,
};
exports.Select.defaultProps = {
    className: 'optionSelector',
    placeholder: '',
    selected: null,
    onChange: function () {
    },
    onClick: function () {
    },
    items: [],
    render: null,
};
