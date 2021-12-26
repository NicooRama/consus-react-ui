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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { normalizeDisplay } from "@consus/js-utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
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
export var Select = function (_a) {
    var className = _a.className, _b = _a.pretext, pretext = _b === void 0 ? '' : _b, items = _a.items, selected = _a.selected, placeholder = _a.placeholder, onChange = _a.onChange, onClick = _a.onClick, render = _a.render, id = _a.id;
    var _c = useState(false), showOptions = _c[0], setShowOptions = _c[1];
    var _d = useState(selected), selectedItem = _d[0], setSelectedItem = _d[1];
    useEffect(function () {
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
    var normalizedDisplay = normalizeDisplay(render);
    return (_jsxs("div", __assign({ css: styles, className: "".concat(className, " fix-firefox"), id: id }, { children: [_jsx("div", __assign({ role: 'button', className: "select ".concat(showOptions ? 'focus' : ''), onClick: onSelectClick }, { children: _jsxs("div", __assign({ className: "content" }, { children: [_jsx("div", __assign({ className: selectedItem === null ? 'placeholder' : '' }, { children: selectedItem === null ? placeholder : _jsxs("div", __assign({ className: 'selected-item' }, { children: [_jsx("div", { children: pretext }, void 0), normalizedDisplay(selectedItem)] }), void 0) }), void 0), _jsx(FontAwesomeIcon, { icon: faChevronDown }, void 0)] }), void 0) }), void 0), showOptions && (_jsx("div", __assign({ "data-testid": 'select-options', className: "options" }, { children: items.map(function (item, key) { return (_jsx("div", __assign({ "data-testid": "option-".concat(key), role: 'button', className: "option", onClick: function () { return selectItem(item); } }, { children: normalizedDisplay(item) }), key)); }) }), void 0))] }), void 0));
};
Select.propTypes = {
    className: PropTypes.string,
    pretext: PropTypes.string,
    placeholder: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.any),
    selected: PropTypes.any,
    onChange: PropTypes.func,
    onClick: PropTypes.func,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    id: PropTypes.string,
};
Select.defaultProps = {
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