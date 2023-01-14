import PropTypes from 'prop-types';
import {Checkbox} from "../checkbox/Checkbox";
import {useEffect, useState} from "react";
import {normalizeDisplay} from "@consus/js-utils";
import {ConsusTheme} from "../../styles/theme.interface";
import {ConsusRender} from "../../types";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {mobileMediaQuery} from "../../styles/common";

const styles = (theme: ConsusTheme) => ({
    display: 'flex',
    gap: theme.spacing.xs,
    flexWrap: 'wrap',
    '.checkbox': {
        color: 'black',
        render: 'inline-flex',
        border: theme.border,
        borderRadius: theme.borderRadius,
        padding: '10.5px 16px 10.5px 10px',

        '&:focus': {
            borderColor: theme.colors.primary.normal,
        },

        [mobileMediaQuery]: {
            width: '100%',
        }
    }
});

export interface CheckOptionsSelectorProps {
    options: any[];
    selecteds?: any[];
    render?: ConsusRender,
    comparator?: (option: any) => ((selected: any) => boolean);
    onChange: (selecteds: any[]) => void;
    className?: string;
    children?: any;
    [props: string]: any;
}

export const CheckOptionsSelector = ({
                                         options,
                                         selecteds = [],
                                         comparator,
                                         render,
                                         onChange,
                                         className = "",
                                         children,
    ...props
                                     }: CheckOptionsSelectorProps) => {
    const [innerSelecteds, setInnerSelecteds] = useState(selecteds);

    comparator = comparator || ((option) => ((selected: any) => selected === option));

    useEffect(() => {
        setInnerSelecteds(selecteds);
    }, [JSON.stringify(selecteds)]);

    const handleChange = (selected: any, i: number) => {
        const updatedSelecteds: any[] = [...innerSelecteds];
        const option = options[i];

        if (selected) {
            updatedSelecteds.push(option);
        } else {
            updatedSelecteds.splice(updatedSelecteds.findIndex(u => u === option), 1);
        }

        setInnerSelecteds(updatedSelecteds);
        onChange(updatedSelecteds);
    };

    render = normalizeDisplay(render);

    // @ts-ignore
    return (<div css={styles} className={className} {...props}>
        {
            options.map((option, i) => (
                <Checkbox key={i}
                          className={'checkbox'}
                          checked={innerSelecteds.some((comparator as any)(option))}
                          handleLabelClick={true}
                          onChange={(selected: any) => handleChange(selected, i)}
                          data-testid={`checkbox`}
                >
                    {(render as (item: any) => string)(option)}
                </Checkbox>
            ))
        }
        {
            !!children && children
        }
    </div>)
};

CheckOptionsSelector.propTypes = {
    className: PropTypes.string,
    onChange: PropTypes.func.isRequired,
    options: PropTypes.array.isRequired,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    selecteds: PropTypes.array,
};
