import PropTypes from 'prop-types';
import {ConsusRender} from "../../types";
import {ConsusTheme} from "../../styles/theme.interface";
import {useEffect, useState} from 'react';
import {normalizeDisplay} from '@consus/js-utils';
import {Tag} from "./Tag";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => ({
    display: 'flex',
    '.tag': {
        marginRight: theme.spacing.xs,
        marginBottom: theme.spacing.xs,
    },
});

export interface TagListProps {
    items: any[];
    render?: ConsusRender;
    className?: string;
    onChange?: (item: any) => void;
    selected?: any;
}

export const TagList = ({
                            items,
                            render,
                            onChange,
                            selected,
                            className = ""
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

    return (<div css={styles} className={`tag-list ${className}`}>
        {
            items.map((item, key) => (
                <Tag key={key} onClick={onClick(item) as any}
                     active={isOptionSelected(item)}>
                    {normalizedRender(item)}
                </Tag>
            ))
        }
    </div>)
};

TagList.propTypes = {
    className: PropTypes.string,
    items: PropTypes.array.isRequired,
    render: PropTypes.oneOfType([PropTypes.string, PropTypes.func])
};
