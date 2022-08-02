import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme): any => ({
    '&.radio': {
        fontSize: theme.font.size.sm,
        display: 'flex',
        alignItems: 'center',
        position: 'relative',

        // '&.disabled .box': {
        //     border: `0px `,
        //     backgroundColor: colors.gray.lightest,
        // },

        '.box': {
            borderRadius: 999,
            boxShadow: `0 0 0 1px ${theme.colors.inputs.border}`,
            border: `2px solid white`,
            position: 'relative',
            width: theme.font.size.sm + 2,
            height: theme.font.size.sm + 2,
            backgroundColor: 'white',
            marginRight: 10,
        },

        '&.checked .box': {
            backgroundColor: theme.colors.primary.normal,
        },
        '.icon': {
            borderRadius: 0.5,
            position: 'absolute',
            left: 0,
            top: 0,
            width: theme.font.size.sm - 4,
            height: theme.font.size.sm - 4,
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
});

export interface RadioButtonProps {
    children?: any,
    checked?: boolean,
    onCheck: () => void;
    className?: string;
    [props: string]: any;
}

export const RadioButton = ({children, checked, onCheck, className = "", ...props}: RadioButtonProps) => {
    return (
        <ButtonWrapper css={styles}
                       type="button"
            className={`radio ${className} ${checked ? 'checked' : ''}`}
                       onClick={onCheck}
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

RadioButton.propTypes = {
    children: PropTypes.node,
    checked: PropTypes.bool.isRequired,
    onCheck: PropTypes.func.isRequired,
    className: PropTypes.string,
};
