import PropTypes from 'prop-types';
import {ConsusTheme} from '../../styles/theme.interface';
import {ConsusRender} from "../../types";
import {RadioButton} from "../radio-button/RadioButton";
import {normalizeDisplay} from "@consus/js-utils";
import {mobileMediaQuery} from "../../styles/common";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'flex',
    gap: theme.spacing.xs,
    flexWrap: 'wrap',

    '.radio-container': {
        color: 'black',
        border: theme.border,
        borderRadius: theme.borderRadius,
        paddingTop: theme.spacing.sm - 1.5,
        paddingBottom: theme.spacing.sm - 1.5,
        paddingLeft: theme.spacing.sm,
        paddingRight: theme.spacing.lg,

        '&:focus:not(.disabled)': {
            borderColor: theme.colors.primary.normal,
        },

        '&.disabled': {
            backgroundColor: theme.colors.inputs.disabled,
            cursor: 'default'
        },

        '&.disabled:not(.checked)': {
            '.box': {
                backgroundColor: theme.colors.inputs.disabled,
            }
        },

        [mobileMediaQuery]: {
            width: '100%',
        }
    }
});

export interface RadioButtonGroupProps {
    options: any[],
    render?: ConsusRender,
    selected?: any,
    className?: string,
    comparator?: (option: any) => boolean;
    onCheck: (option: any) => void,
    disabled?: boolean;

    [props: string]: any;
}

export const RadioButtonGroup = ({
                                     options,
                                     render,
                                     onCheck,
                                     selected,
                                     comparator,
                                     className = "",
                                     disabled,
                                     ...props
                                 }: RadioButtonGroupProps) => {
    render = normalizeDisplay(render);

    comparator = comparator || ((option) => option === selected);

    // @ts-ignore
    return (<div css={styles} className={className} {...props}>
        {
            options.map((option: any, index: number) => (
                <RadioButton onCheck={() => onCheck(option)}
                             checked={(comparator as any)(option)}
                             className={'radio-container'}
                             key={index}
                             disabled={disabled}
                >
                    {(render as (item: any) => string)(option)}
                </RadioButton>
            ))
        }
    </div>)
};