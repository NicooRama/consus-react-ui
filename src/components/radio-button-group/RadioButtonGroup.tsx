import PropTypes from 'prop-types';
import { ConsusTheme } from '../../styles/theme.interface';
import {ConsusRender} from "../../types";
import {RadioButton} from "../radio-button/RadioButton";
import {normalizeDisplay} from "@consus/js-utils";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'flex',

    '.radio-container': {
        color: 'black',
        marginRight: 8,
        marginBottom: 8,
        render: 'inline-flex',
        border: theme.border,
        borderRadius: theme.borderRadius,
        padding: '12px 16px 12px 10px',
        backgroundColor: 'white',
    }
});

export interface RadioButtonGroupProps {
    options: any[],
    render?: ConsusRender,
    selected?: any,
    className?: string,
    onCheck: (option: any) => void,
}

export const RadioButtonGroup = ({options, render, onCheck, selected, className = ""}: RadioButtonGroupProps) => {
    render = normalizeDisplay(render);

    return (<div css={styles} className={className}>
        {
            options.map((option: any, index: number) => (
                <div className={'radio-container'} key={index}>
                    <RadioButton onCheck={() => onCheck(option)} checked={option === selected}>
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
