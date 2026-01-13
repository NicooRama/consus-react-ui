import React from 'react';
import {useTable} from "react-table";
import styled from 'styled-components';
import {BackofficeTableHead} from "./BackofficeTableHead/BackofficeTableHead";
import {BackofficeTableBody} from "./BackofficeTableBody/BackofficeTableBody";
import {TableContainer} from "../../simple-table/SimpleTable";
import { Row } from "@tanstack/react-table";

const StyledTableContainer = styled(TableContainer)`
`

const Table = styled.table`
  background-color: white;
`

export interface BackofficeTableProps {
    data: any[];
    columns: any[];
    onRowClick?: (values: any, row: Row<any>) => void;
    "data-testid"?: string;
}

export const BackofficeTable = ({data, columns, onRowClick, ...props}:BackofficeTableProps) => {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        prepareRow,
        rows,
    } = useTable(
        {
            columns,
            data,
        },
    )

    return (<StyledTableContainer data-testid={'backoffice-table'} {...props}>
        <Table {...getTableProps()}>
            <BackofficeTableHead headerGroups={headerGroups}/>
            <BackofficeTableBody rows={rows} prepareRow={prepareRow} tableBodyProps={getTableBodyProps()} onRowClick={onRowClick}/>
        </Table>
    </StyledTableContainer>)
};
