import React from "react";
import {MyDateUtils} from "@consus/js-utils";
import {ReactTableLoader} from "./ReactTableLoader";
import {ConfirmationPopoverButton, ConfirmationPopoverButtonProps} from "../popover/ConfirmationPopoverButton";

//https://www.npmjs.com/package/react-table

const spanishConfig = {
    previousText: 'Anterior',
    nextText: 'Siguiente',
    loadingText: 'Cargando...',
    noDataText: 'No se han encontrado filas',
    pageText: 'Página',
    ofText: 'de',
    rowsText: 'filas',
};

const customOptions = {
    defaultPageSize: 100,
    LoadingComponent: ReactTableLoader,
};

const customConfig = {
    ...spanishConfig,
    ...customOptions,
};

export const ReactTableConfig: any = {
    ...spanishConfig,
    ...customOptions,
    ...customConfig
};


export const customColumnsDefaults = {
    minResizeWidth: 10
};

//TODO: ojo que ya no uso bootstrap
export const tableStyles = {
    cellClassName: 'text-center align-self-center'
};

type Accessor = string | ((value: any) => string);

export const columnFactory = {
    simple: (Header: string, accessor: Accessor, id: string, className = tableStyles.cellClassName) => {
        return {
            ...customColumnsDefaults,
            Header,
            accessor,
            id,
            className,
        }
    },
    date: (accessor: Accessor = 'date') => {
        return {
            ...customColumnsDefaults,
            Header: 'Fecha',
            accessor: accessor,
            className: tableStyles.cellClassName,
            Cell: (props: any) => MyDateUtils.toArgFormat(props.value)
        };
    },
    time: (accessor: Accessor = 'date') => {
        return {
            ...customColumnsDefaults,
            Header: 'Hora',
            accessor: accessor,
            className: tableStyles.cellClassName,
            Cell: (props: any) => MyDateUtils.toHourFormat(props.value)
        };
    },
    cell: (Header: string, Cell: (props: any) => any) => {
        return {
            ...customColumnsDefaults,
            Header,
            className: tableStyles.cellClassName,
            Cell
        }
    },
    removeButton: (popoverProps: ConfirmationPopoverButtonProps, id = "remove"): any => {
        return {
            ...customColumnsDefaults,
            Header: '',
            id: id,
            accessor: (value: any) => value,
            sortable: false,
            className: tableStyles.cellClassName,
            Cell: (): any => {
                return <ConfirmationPopoverButton {...popoverProps} />;
            }
        }
    },
};
