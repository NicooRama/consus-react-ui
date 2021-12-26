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
var styles = function (theme) {
    var baseStyles = {
        border: "solid 1px ".concat(theme.colors.inputs.border),
        borderRadius: theme.inputs.borderRadius,
        cursor: 'pointer',
        width: 'inherit',
        backgroundColor: 'white',
        position: 'relative',
        color: theme.colors.typographic.solid,
    };
    var fieldBaseStyles = {
        options: {
            border: "solid 1px ".concat(theme.colors.inputs.border),
            borderRadius: theme.inputs.borderRadius,
            cursor: 'pointer',
            width: 'inherit',
            backgroundColor: 'white',
            color: theme.colors.typographic.solid,
            borderColor: theme.colors.inputs.border,
            paddingTop: theme.spacing.xxs,
            paddingBottom: theme.spacing.xxs,
            marginTop: -1,
            zIndex: 1,
            maxHeight: 152,
            overflow: 'auto',
            div: {
                width: 'inherit',
            },
            '.option': {
                width: 'inherit',
                padding: "".concat(theme.spacing.xs, "px ").concat(theme.spacing.sm, "px"),
                '&:hover': {
                    backgroundColor: theme.colors.primary,
                    transitionDuration: '0.2s',
                },
                '&:first-of-type': {
                    borderTopLeftRadius: theme.inputs.borderRadius,
                    borderTopRightRadius: theme.inputs.borderRadius,
                },
                '&:last-of-type': {
                    borderBottomLeftRadius: theme.inputs.borderRadius,
                    borderBottomRightRadius: theme.inputs.borderRadius,
                },
            },
        },
    };
    return {
        position: 'relative',
        width: '-webkit-fill-available',
        '&.fix-firefox': {
            width: '-moz-available',
        },
        '.content': {
            lineHeight: '22px',
            '.placeholder': {
                color: theme.colors.inputs.placeholder,
                lineHeight: 'normal',
            },
            '.selected-item': {
                display: 'flex',
            }
        },
        '.select': __assign(__assign({}, baseStyles), { boxSizing: 'content-box', padding: "".concat(theme.spacing.xs, "px ").concat(theme.spacing.sm, "px"), paddingRight: 35, fontSize: theme.typographic.body.lg, display: 'block', minHeight: 22, '&.focus': {
                borderColor: theme.colors.primary,
                '& + .options': {
                    borderColor: theme.colors.primary,
                }
            }, svg: {
                position: 'absolute',
                top: '30%',
                right: '12px',
                path: {
                    fill: theme.colors.primary,
                }
            } }),
        '.options': __assign(__assign({}, fieldBaseStyles.options), { position: 'absolute', zIndex: 5 }),
    };
};
var Select = function (_a) {
    var className = _a.className, _b = _a.pretext, pretext = _b === void 0 ? '' : _b, items = _a.items, selected = _a.selected, placeholder = _a.placeholder, onChange = _a.onChange, onClick = _a.onClick, render = _a.render, id = _a.id;
    var _c = (0, react_1.useState)(false), showOptions = _c[0], setShowOptions = _c[1];
    var _d = (0, react_1.useState)(selected), selectedItem = _d[0], setSelectedItem = _d[1];
    (0, react_1.useEffect)(function () {
        setSelectedItem(selected);
    }, [selected]);
    var selectItem = function (item) {
        console.log(item);
        setSelectedItem(item);
        setShowOptions(false);
        onChange(item);
    };
    var onSelectClick = function () {
        onClick(!showOptions);
        setShowOptions(!showOptions);
    };
    var normalizedDisplay = (0, js_utils_1.normalizeDisplay)(render);
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: "".concat(className, " fix-firefox"), id: id }, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ role: 'button', className: "select ".concat(showOptions ? 'focus' : ''), onClick: onSelectClick }, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ className: "content" }, { children: [(0, jsx_runtime_1.jsx)("div", __assign({ className: selectedItem === null ? 'placeholder' : '' }, { children: selectedItem === null ? placeholder : (0, jsx_runtime_1.jsxs)("div", __assign({ className: 'selected-item' }, { children: [(0, jsx_runtime_1.jsx)("div", { children: pretext }, void 0), normalizedDisplay(selectedItem)] }), void 0) }), void 0), (0, jsx_runtime_1.jsx)(react_fontawesome_1.FontAwesomeIcon, { icon: free_solid_svg_icons_1.faChevronDown }, void 0)] }), void 0) }), void 0), showOptions && ((0, jsx_runtime_1.jsx)("div", __assign({ "data-testid": 'select-options', className: "options" }, { children: items.map(function (item, key) { return ((0, jsx_runtime_1.jsx)("div", __assign({ "data-testid": "option-".concat(key), role: 'button', className: "option", onClick: function () { return selectItem(item); } }, { children: normalizedDisplay(item) }), key)); }) }), void 0))] }), void 0));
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
//# sourceMappingURL=Select.js.map