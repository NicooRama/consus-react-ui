/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import PropTypes from 'prop-types';
import {useState, useEffect} from 'react';
import {normalizeDisplay} from "@consus/js-utils";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown} from "@fortawesome/free-solid-svg-icons";
import {ConsusTheme} from "../../styles/theme.interface";
import {ConsusRender} from "../../types";

// fix
const minHeight = 19;

const styles: any = (theme: ConsusTheme) => {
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
            lineHeight: `${minHeight}px`,
            '.placeholder': {
                color: theme.colors.inputs.placeholder,
                lineHeight: 'normal',
            },
            '.selected-item': {
                display: 'flex',
            }
        },
        '.select': {
            ...baseStyles,
            boxSizing: 'content-box',
            padding: theme.spacing.sm,
            paddingRight: 35,
            fontSize: theme.typographic.body.lg,
            display: 'block',
            minHeight: minHeight,

            '&.focus': {
                borderColor: theme.colors.primary,

                '& + .options': {
                    borderColor: theme.colors.primary,
                }
            },

            svg: {
                position: 'absolute',
                top: '30%',
                right: '12px',
                path: {
                    fill: theme.colors.primary,
                }
            }
        },
        '.options': {
            ...fieldBaseStyles.options,
            position: 'absolute',
            zIndex: 5,
        },
    }
};

export interface SelectProps {
    className?: string;
    pretext?: string;
    items: any[];
    selected: any;
    placeholder?: string;
    onChange: (item: any) => any;
    onClick: (showOptions: boolean) => any;
    render?: ConsusRender,
    id?: string,
}

export const Select = ({
                           className,
                           pretext = '',
                           items,
                           selected,
                           placeholder,
                           onChange,
                           onClick,
                           render,
                           id,
                       }: SelectProps) => {
    const [showOptions, setShowOptions] = useState(false);
    const [selectedItem, setSelectedItem] = useState(selected);

    useEffect(() => {
        setSelectedItem(selected);
    }, [selected]);

    const selectItem = (item: any) => {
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

    return (
        <div css={styles} className={`${className} fix-firefox`} id={id}>
            <div role={'button'} className={`select ${showOptions ? 'focus' : ''}`} onClick={onSelectClick}>
                <div className="content">
                    <div className={selectedItem === null ? 'placeholder' : ''}>
                        {selectedItem === null ? placeholder : <div className={'selected-item'}>
                            <div>
                                {pretext}
                            </div>
                            {normalizedDisplay(selectedItem)}
                        </div>}
                    </div>
                    <FontAwesomeIcon icon={faChevronDown}/>
                </div>
            </div>
            {showOptions && (
                <div data-testid={'select-options'} className="options">
                    {items.map((item, key) => (
                        <div data-testid={`option-${key}`} role={'button'} key={key} className="option" onClick={() => selectItem(item)}>
                            {normalizedDisplay(item)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

Select.propTypes = {
    className: PropTypes.string,
    pretext: PropTypes.string,
    placeholder: PropTypes.string,
    items: PropTypes.arrayOf(
        PropTypes.any,
    ),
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
