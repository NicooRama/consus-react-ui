import PropTypes from 'prop-types';
import {icons} from "../icon/icons";
import {Icon} from "../icon/Icon";
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";
import {ReactElement, useEffect, useState} from "react";
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {mobileMediaQuery} from "../../styles/common";

const styles = (theme: ConsusTheme): any => {
    const {colors} = theme;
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
            border: `1px solid ${colors.inputs.border}`,
            width: 20,
            height: 20,
            cursor: 'pointer',
            path: {
                fill: `${colors.primary.normal}`,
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
                fill: `${colors.disabled}`,
            },
        },
    }
};

export interface CheckboxProps {
    checked?: boolean;
    disabled?: boolean;
    children?: ReactElement | string;
    onChange?: (checked: boolean) => void;
    className?: string;
    handleLabelClick?: boolean,
    iconProps?: any,

    [props: string]: any;
}

export const Checkbox = ({
                             checked = false,
                             disabled = false,
                             children,
                             onChange = () => {
                             },
                             className = "",
                             handleLabelClick = true,
                             iconProps,
                             ...props
                         }: CheckboxProps) => {
    const [checkedState, setChecked] = useState(checked);

    useEffect(() => {
        setChecked(checked);
    }, [checked]);

    const toggleCheck = (e: any) => {
        e.stopPropagation();
        e.preventDefault();
        if (!disabled) {
            onChange(!checkedState);
            setChecked(!checkedState);
        }
    };

    const toggleLabel = handleLabelClick ? toggleCheck : (e: any) => {
    };

    return (
        <ButtonWrapper
            data-testid={'checkbox'}
            type="button"
            css={styles}
            className={`${className}  ${disabled ? 'disabled' : ''} ${checkedState ? 'checked' : ''} ${!!children ? 'have-children' : ''}`}
            onClick={toggleLabel}
            {...props}
        >
            {/*<div className="square">*/}
            <div className="icon" onClick={toggleCheck}>
                {checkedState &&
                <Icon data-testid="check-icon" icon={icons.check} width={18} height={18} {...iconProps}/>}
            </div>
            {/*</div>*/}
            <div data-testid={'check-label'} className={'check-label'} onClick={toggleLabel}>
                {children}
            </div>
        </ButtonWrapper>
    );
};

Checkbox.propTypes = {
    checked: PropTypes.bool,
    disabled: PropTypes.bool,
    children: PropTypes.node,
    onChange: PropTypes.func,
    className: PropTypes.string,
    handleLabelClick: PropTypes.bool,
};

