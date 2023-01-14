/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import PropTypes from 'prop-types';
import {useState, useEffect, useRef} from 'react';
import {normalizeDisplay} from "@consus/js-utils";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faChevronDown} from "@fortawesome/free-solid-svg-icons";
import {ConsusTheme} from "../../styles/theme.interface";
import {ConsusRender} from "../../types";
import {optionsStyles, optionStyles} from "./optionsStyles";
import { ButtonWrapper } from "../button-wrapper/ButtonWrapper";
import keycode from "keycode";
import {isLastElement} from "@consus/js-utils";
// fix

const styles: any = (theme: ConsusTheme) => {
    const minHeight = theme.font.size.sm;

    const baseStyles = {
        border: `solid 1px ${theme.colors.inputs.border}`,
        borderRadius: theme.inputs.borderRadius,
        cursor: 'pointer',
        width: 'inherit',
        backgroundColor: 'white',
        position: 'relative',
        color: theme.colors.typographic.solid,
    };

    const defaultOptionsStyles = optionsStyles(theme);
    const defaultOptionStyles = optionStyles(theme);

    const fieldBaseStyles = {
        options: {
            ...defaultOptionsStyles,
            div: {
                width: 'inherit',
            },
            '.option': {
                ...defaultOptionStyles,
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
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            lineHeight: `${minHeight - 3}px`,
            '.placeholder': {
                color: theme.colors.inputs.placeholder,
                fontSize: theme.font.size.xs,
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
            fontSize: theme.font.size.xs,
            display: 'flex',
            alignItems: 'center',
            minHeight: minHeight,

            '&:focus': {
                borderColor: theme.colors.primary.normal,

                '& + .options': {
                    borderColor: theme.colors.primary.normal,
                }
            },

            svg: {
                position: 'absolute',
                top: '30%',
                right: '12px',
                path: {
                    fill: theme.colors.primary.normal,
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
    [props: string]: any;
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
    ...props
                       }: SelectProps) => {
    const [showOptions, setShowOptions] = useState(false);
    const [selectedItem, setSelectedItem] = useState(selected);
    const ref = useRef({});

    useEffect(() => {
        setSelectedItem(selected);
    }, [selected]);

    const selectItem = (item: any) => {
        setSelectedItem(item);
        setShowOptions(false);
        onChange(item);
    };

    const onSelectClick = () => {
        onClick(!showOptions);
        setShowOptions(!showOptions);
    };

    const normalizedDisplay = normalizeDisplay(render);

    const selectHandleKey = (e: any) => {
        if (keycode.codes.down === e.keyCode) {
            if(!showOptions) {
                setShowOptions(true);
                return;
            }
            if(items.length >0) {
                ((ref.current as any)[0] as any).focus();
            }
        }
    }

    const optionHandleKey = (index: number) => (e: any) => {
        //Flecha hacia abajo
        if(keycode.codes.down === e.keyCode) {
            if(isLastElement(items, index)) {
                setShowOptions(false);
                return;
            }
            ((ref.current as any)[index + 1] as any).focus();
            return;
        }
        //Flecha hacia arriba
        if(keycode.codes.up === e.keyCode && index > 0) {
            ((ref.current as any)[index - 1] as any).focus();
            return;
        }

        if (isLastElement(items,index) && keycode.codes.tab === e.keyCode) {
            setShowOptions(false);
        }
    }

    return (
        <div css={styles} className={`${className} fix-firefox`} id={id} {...props}>
            <ButtonWrapper role={'button'}
                           className={`select ${showOptions ? 'focus' : ''}`}
                           onClick={onSelectClick}
                           onKeyDown={selectHandleKey}
                           type={'button'}
            >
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
            </ButtonWrapper>
            {showOptions && (
                <div data-testid={'select-options'} className="options">
                    {items.map((item, index) => (
                        <ButtonWrapper data-testid={`option-${index}`}
                                       role={'button'}
                                       key={index}
                                       className="option"
                                       onClick={() => selectItem(item)}
                                       buttonRef={(buttonRef: any) => (ref.current as any)[index] = buttonRef}
                                       onKeyDown={optionHandleKey(index)}
                                       type={'button'}
                        >
                            {normalizedDisplay(item)}
                        </ButtonWrapper>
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
