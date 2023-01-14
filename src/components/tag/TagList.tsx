import PropTypes from 'prop-types';
import {ConsusRender} from "../../types";
import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";
import {useEffect, useState} from 'react';
import {normalizeDisplay} from '@consus/js-utils';
import {Tag} from "./Tag";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.xs
});

export interface TagListProps {
    color?: ThemeColorIndex;
    items: any[];
    render?: ConsusRender;
    className?: string;
    onChange?: (item: any) => void;
    conditionalClassName?: (item: any, index?: number) => string;
    selected?: any;
    [props: string]: any;
}

export const TagList = ({
                            color = 'tag',
                            items,
                            render,
                            onChange,
                            selected,
                            conditionalClassName = (item: any) => '',
                            className = "",
    ...props
                        }: TagListProps) => {
    const [itemSelected, setItemSelected] = useState(selected);

    useEffect(() => {
        //FIXME: con objetos no esta funcionando el seleccionado por afuera.
        setItemSelected(selected);
    }, [selected]);

    const normalizedRender = normalizeDisplay(render);
    const isOptionSelected = (option: any) => option === itemSelected;
    const isClickeable = !!onChange;

    const onClick = (option: any) => {
        if (!isClickeable) return;
        return () => {
            const newOption: any = isOptionSelected(option) ? null : option;
            setItemSelected(newOption);
            onChange && onChange(newOption);
        }
    };

    // @ts-ignore
    return (<div css={styles} className={`tag-list ${className}`} {...props}>
        {
            items.map((item, key) => (
                <Tag key={key}
                     color={color}
                     className={conditionalClassName(item, key)}
                     onClick={onClick(item) as any}
                     active={isOptionSelected(item)}>
                    {normalizedRender(item)}
                </Tag>
            ))
        }
    </div>)
};
