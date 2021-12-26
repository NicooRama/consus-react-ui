import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { normalizeDisplay } from "@consus/js-utils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
const styles = (theme) => {
    const baseStyles = {
        border: `solid 1px ${theme.colors.inputs.border}`,
        borderRadius: theme.inputs.borderRadius,
        cursor: 'pointer',
        width: 'inherit',
        backgroundColor: 'white',
        position: 'relative',
        color: theme.colors.typographic.solid,
    };
    const fieldBaseStyles = {
        options: {
            border: `solid 1px ${theme.colors.inputs.border}`,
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
                padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`,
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
        '.select': Object.assign(Object.assign({}, baseStyles), { boxSizing: 'content-box', padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`, paddingRight: 35, fontSize: theme.typographic.body.lg, display: 'block', minHeight: 22, '&.focus': {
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
        '.options': Object.assign(Object.assign({}, fieldBaseStyles.options), { position: 'absolute', zIndex: 5 }),
    };
};
export const Select = ({ className, pretext = '', items, selected, placeholder, onChange, onClick, render, id, }) => {
    const [showOptions, setShowOptions] = useState(false);
    const [selectedItem, setSelectedItem] = useState(selected);
    useEffect(() => {
        setSelectedItem(selected);
    }, [selected]);
    const selectItem = (item) => {
        console.log(item);
        setSelectedItem(item);
        setShowOptions(false);
        onChange(item);
    };
    const onSelectClick = () => {
        onClick(!showOptions);
        setShowOptions(!showOptions);
    };
    const normalizedDisplay = normalizeDisplay(render);
    return (_jsxs("div", Object.assign({ css: styles, className: `${className} fix-firefox`, id: id }, { children: [_jsx("div", Object.assign({ role: 'button', className: `select ${showOptions ? 'focus' : ''}`, onClick: onSelectClick }, { children: _jsxs("div", Object.assign({ className: "content" }, { children: [_jsx("div", Object.assign({ className: selectedItem === null ? 'placeholder' : '' }, { children: selectedItem === null ? placeholder : _jsxs("div", Object.assign({ className: 'selected-item' }, { children: [_jsx("div", { children: pretext }, void 0), normalizedDisplay(selectedItem)] }), void 0) }), void 0), _jsx(FontAwesomeIcon, { icon: faChevronDown }, void 0)] }), void 0) }), void 0), showOptions && (_jsx("div", Object.assign({ "data-testid": 'select-options', className: "options" }, { children: items.map((item, key) => (_jsx("div", Object.assign({ "data-testid": `option-${key}`, role: 'button', className: "option", onClick: () => selectItem(item) }, { children: normalizedDisplay(item) }), key))) }), void 0))] }), void 0));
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
    onChange: () => {
    },
    onClick: () => {
    },
    items: [],
    render: null,
};
//# sourceMappingURL=Select.js.map