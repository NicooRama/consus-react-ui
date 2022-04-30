import PropTypes from 'prop-types';
import {normalizeDisplay, StrUtils} from "@consus/js-utils";
import {ConsusRender, SpacingType, MeasureEnum} from "../../types";
import {ConsusTheme} from "../../styles/theme.interface";
import {LoaderWrapper} from "../loader-wrapper/LoaderWrapper";
import {ListPaginationBar, ListPaginationBarProps} from "../pagination/ListPaginationBar";
import {useEffect, useState} from "react";

/** @jsxImportSource @emotion/react */


const styles = (theme: ConsusTheme) => {
    const generatedStyles: any = {
        '.list-content': {
            display: 'grid',
            gridTemplateColumns: '1fr',
        },
        ul: {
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
        };
        generatedStyles['.list-content'][`&.${spacing}`] = {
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
    itemSpacing?: SpacingType,
    paginated?: boolean,
    loading?: boolean,
    paginationProps?: Partial<ListPaginationBarProps>,

    [props: string]: any;
}

//TODO: handlear active item
export const List = ({
                         items = [],
                         activeItem,
                         onClick,
                         render,
                         itemSpacing = 'sm',
                         emptyMessage = "No hay elementos en la lista",
                         loading = false,
                         paginated = false,
                         className = "",
                         paginationProps = {},
                         ...props
                     }: ListProps) => {
    const [renderedItems, setRenderedItems] = useState(paginated ? items.slice(0, paginationProps.pageSize || 5) : items);
    const [pageNumber, setPageNumber] = useState(paginationProps?.initialPage || 0);

    //TODO: ver por que se esta rerendizando cuando cambia un item
    useEffect(() => {
        const pageSize = paginationProps.pageSize || 5
        setRenderedItems(paginated ? items.slice(pageNumber * pageSize, (pageNumber * pageSize) + pageSize) : items);
    }, [items, paginationProps.pageSize])

    render = normalizeDisplay(render) as (item: any) => string;
    const emptyMessageRender = (StrUtils.isString(emptyMessage) ? () => emptyMessage : emptyMessage) as () => string;

    function renderItem(item: any) {
        return (render as (item: any, active: boolean) => string)(item, activeItem === item)
    }

    const changeItems = (newItems: any[], newPageNumber: number) => {
        setPageNumber(newPageNumber);
        setRenderedItems(newItems)
    };

    return (<div css={styles} className={className} {...props}>
        <LoaderWrapper loading={loading} center={true}>
            {
                renderedItems.length > 0 ? <div className={`list-content ${itemSpacing}`}>
                    <ul className={itemSpacing}>
                        {renderedItems.map((item, i) => (
                            <li key={i}>
                                {
                                    !!onClick ?
                                        <div role={'button'} onClick={() => onClick(item)} className={'button-wrapper'}>
                                            {renderItem(item)}
                                        </div> :
                                        renderItem(item)
                                }
                            </li>
                        ))}
                    </ul>
                    {
                        paginated && <ListPaginationBar items={items} onPageChange={changeItems} {...paginationProps}/>
                    }
                </div> : (emptyMessageRender)()
            }
        </LoaderWrapper>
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
    loading: PropTypes.bool,
    paginated: PropTypes.bool,
    paginationProps: PropTypes.object,
};
