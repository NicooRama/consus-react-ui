import PropTypes from 'prop-types';
import { ConsusTheme } from '../../styles/theme.interface';
import {ConsusRender} from "../../types";
import {RadioButton} from "../radio-button/RadioButton";
import {normalizeDisplay} from "@consus/js-utils";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'flex',
    gap: theme.spacing.xs,
    flexWrap: 'wrap',

    '.radio-container': {
        color: 'black',
        border: theme.border,
        borderRadius: theme.borderRadius,
        paddingTop: theme.spacing.xs + 2,
        paddingBottom: theme.spacing.xs + 2,
        paddingLeft: theme.spacing.xs + 2,
        paddingRight: theme.spacing.md,
        backgroundColor: 'white',
    }
});

export interface RadioButtonGroupProps {
    options: any[],
    render?: ConsusRender,
    selected?: any,
    className?: string,
    comparator?: (option: any) => boolean;
    onCheck: (option: any) => void,
}

export const RadioButtonGroup = ({
                                     options,
                                     render,
                                     onCheck,
                                     selected,
                                     comparator,
                                     className = ""}: RadioButtonGroupProps) => {
    render = normalizeDisplay(render);

    comparator = comparator || ((option) => option === selected);

    // @ts-ignore
    return (<div css={styles} className={className}>
        {
            options.map((option: any, index: number) => (
                <div className={'radio-container'} key={index}>
                    <RadioButton onCheck={() => onCheck(option)} checked={(comparator as any)(option)}>
                        {(render as (item: any) => string)(option)}
                    </RadioButton>
                </div>
            ))
        }
    </div>)
};

RadioButtonGroup.propTypes = {
    options: PropTypes.array.isRequired,
    onCheck: PropTypes.func.isRequired,
    selected: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    className: PropTypes.string,
};
