import PropTypes from 'prop-types';
import {normalizeDisplay, StrUtils} from "@consus/js-utils";
import {ConsusRender, Spacing, MeasureEnum} from "../../types";
import {ConsusTheme} from "../../styles/theme.interface";
import {ButtonWrapper} from "../button-wrapper/ButtonWrapper";

/** @jsxImportSource @emotion/react */
const styles = (theme: ConsusTheme) => {
    const generatedStyles: any = {
        ul:{
            listStyleType: 'none',
            margin: 0,
            padding: 0,
            display: 'grid',
            gridTemplateColumns: '1fr',
        },
        '.button-wrapper': {
            pointer: 'cursor',
            width: '100%',
            textAlign: 'inherit'
        }
    }

    Object.values(MeasureEnum).forEach((spacing) => {
        generatedStyles.ul[`&.${spacing}`] = {
            gridGap: theme.spacing[spacing]
        }
    })

    return generatedStyles;
};

export interface ListProps {
    items: any[],
    activeItem?: any,
    onClick?: (item: any) => void,
    render?: ConsusRender,
    emptyMessage?: string | (() => string),
    className?: string,
    itemSpacing?: Spacing,
}

//TODO: handlear active item
export const List = ({
                         items = [],
                         activeItem,
                         onClick,
                         render,
                         itemSpacing = 'sm',
                         emptyMessage = "No hay elementos en la lista",
                         className = ""
}: ListProps) => {
    render = normalizeDisplay(render) as (item: any) => string;
    const emptyMessageRender = (StrUtils.isString(emptyMessage) ? () => emptyMessage : emptyMessage) as () => string;

    function renderItem(item: any) {
        return (render as (item: any, active: boolean) => string)(item, activeItem === item)
    }

    return (<div css={styles} className={className}>
        {
            items.length > 0 ? <ul className={itemSpacing}>
                {items.map((item, i) => (
                    <li key={i}>
                        {
                            !!onClick ? <div role={'button'} onClick={() => onClick(item)} className={'button-wrapper'}>
                                    {renderItem(item)}
                                </div> :
                                renderItem(item)
                        }
                    </li>
                ))}
            </ul>: (emptyMessageRender)()
        }

    </div>)
};

List.propTypes = {
    items: PropTypes.array.isRequired,
    onClick: PropTypes.func.isRequired,
    activeItem: PropTypes.any,
    render: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    emptyMessage: PropTypes.oneOfType([PropTypes.func, PropTypes.string]),
    itemSpacing: PropTypes.oneOf(Object.values(MeasureEnum)),
    className: PropTypes.string,
};
