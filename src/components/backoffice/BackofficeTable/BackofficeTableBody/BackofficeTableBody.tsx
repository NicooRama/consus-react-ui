import { Row } from "@tanstack/react-table";
import React from 'react';


import styled, { css } from 'styled-components';

const Tr = styled.tr<{clickable: boolean}>`
    ${({theme, clickable}: any) =>
            clickable &&
            css`
                &:hover {
                    cursor: pointer;
                    background-color: ${theme.colors.gray.light}
                }
            `}

`

export interface BackofficeTableBodyProps {
    rows: any[];
    prepareRow: any;
    tableBodyProps: any;
    "data-testid"?: string;
    onRowClick?: (values: any, row: Row<any>) => void;
}

export const BackofficeTableBody = ({rows, prepareRow, tableBodyProps, onRowClick, ...props}: BackofficeTableBodyProps) => {
    return (<tbody {...tableBodyProps} data-testid={'backoffice-table-body'} {...props}>
    {rows.map((row: any, i: number) => {
        prepareRow(row)
        return (
            <Tr {...row.getRowProps()} key={`row-${i}`} className={`${!!onRowClick && 'row-clickable'}`} clickable={!!onRowClick} onClick={() => {onRowClick && onRowClick(row.original, row)}}>
                {row.cells.map((cell: any) => {
                    return <td {...cell.getCellProps()}>{cell.render('Cell')}</td>
                })}
            </Tr>
        )
    })}
    </tbody>)
};
