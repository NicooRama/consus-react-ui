import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme): any => {
    const boxSize = theme.font.size.xxs;
    return ({
        gap: theme.spacing.xs,
        '&.radio': {
            fontSize: theme.font.size.sm,
            display: 'flex',
            alignItems: 'center',
            position: 'relative',

            '.box': {
                borderRadius: (boxSize + 2) * 2,
                boxShadow: `0 0 0 1px ${theme.colors.inputs.border}`,
                border: `2px solid white`,
                position: 'relative',
                width: boxSize + 2,
                height: boxSize + 2,
                backgroundColor: 'white',
                flexShrink: 0
            },

            '&.checked .box': {
                backgroundColor: theme.colors.primary.normal,
            },
            '.icon': {
                borderRadius: 0.5,
                position: 'absolute',
                left: 0,
                top: 0,
                width: boxSize - 4,
                height: boxSize - 4,
                cursor: 'pointer',
                path: {
                    fill: theme.colors.primary.normal,
                },
            },
            '&.disabled .icon': {
                cursor: 'default',
                path: {
                    fill: theme.colors.primary.normal,
                },
            },
        }
    })
};

export interface RadioButtonProps {
    children?: any,
    checked?: boolean,
    onCheck: () => void;
    className?: string;
    disabled?: boolean;
    [props: string]: any;
}

export const RadioButton = ({
                                children,
                                checked,
                                onCheck,
                                className = "",
                                disabled,
                                ...props
                            }: RadioButtonProps) => {
    return (
        <ButtonWrapper css={styles}
                       type="button"
                       className={`radio ${className} ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}`}
                       onClick={!disabled ? onCheck : () => {}}
                       {...props}
        >
            <div className="box">
                <div
                    className="icon"
                >
                </div>
            </div>
            {children}
        </ButtonWrapper>)
};