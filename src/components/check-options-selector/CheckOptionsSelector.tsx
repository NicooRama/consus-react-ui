import React from "react"
import {Checkbox} from "../checkbox/Checkbox";
import {useEffect, useState} from "react";
import {normalizeDisplay} from "@consus/js-utils";
import {ConsusRender} from "../../utils/types";

import {mobileMediaQuery} from "../../styles/common";
import styled from "styled-components";

const Component = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.xs}px;
  flex-wrap: wrap;

  .checkbox {
    color: black;
    display: inline-flex;
    border: ${props => props.theme.border};
    border-radius: ${props => props.theme.borderRadius}px;
    padding: 10.5px 16px 10.5px 10px;

    &:focus {
      border-color: ${props => props.theme.colors.primary.normal};
    }

    ${mobileMediaQuery} {
      width: 100%;
    }
  }
`

export interface CheckOptionsSelectorProps {
    options: any[];
    selecteds?: any[];
    render?: ConsusRender,
    comparator?: (option: any) => ((selected: any) => boolean);
    onChange: (selecteds: any[]) => void;
    children?: any;
    }

export const CheckOptionsSelector: React.FC<CheckOptionsSelectorProps> = ({
                                         options,
                                         selecteds = [],
                                         comparator,
                                         render,
                                         onChange,
                                         children,
                                         ...props
                                     }) => {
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

    return (<Component {...props}>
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
    </Component>)
};
