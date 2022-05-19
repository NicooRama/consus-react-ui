import PropTypes from 'prop-types';
import {PaginationBar} from "./PaginationBar";
import {ConsusTheme} from "../../styles/theme.interface";
import {useEffect, useState} from 'react';
import {PaginationUtils} from "@consus/js-utils";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({});

export interface ListPaginationBarProps {
    items: any[];
    onPageChange: (items: any, pageNumber?: number) => void,
    initialPage?: number,
    pageSize?: number,
    className?: string,
    hideNavigators?: boolean,
    [props: string]: any;
}

export const ListPaginationBar = ({
                                      items,
                                      pageSize = 5,
                                      initialPage = 0,
                                      onPageChange,
                                      className = "",
                                      hideNavigators = false,
                                      ...props
                                  }: ListPaginationBarProps) => {
    const [actualPageNumber, setActualPageNumber] = useState(initialPage);
    useEffect(() => {
        changePage(actualPageNumber);
    }, [items, pageSize]);

    const pageCount = PaginationUtils.pageCount(items.length, pageSize);
    const navigationClass = (className: string) => (PaginationUtils.areNavigationNecesary(pageCount) || hideNavigators) ? "d-none" : className;
    const changePage = (pageNumber: number) => {
        const [itemsOfPage, pageSelected] = PaginationUtils.pageState(pageNumber, pageSize, items) as any;
        setActualPageNumber(pageSelected);
        console.log('Cambie pagina', pageSelected, itemsOfPage);
        onPageChange(itemsOfPage, pageNumber);
    };

    const changePageNormalized = (selectedPageNumber: { selected: number }) => changePage(selectedPageNumber.selected);

    return (<PaginationBar previousClassName={navigationClass("previous")}
                           nextClassName={navigationClass("next")}
                           forcePage={actualPageNumber}
                           pageCount={pageCount}
                           onChange={changePageNormalized}
                           {...props}
    />)
};

ListPaginationBar.propTypes = {
    className: PropTypes.string,
};
