"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
	Row,
	SortingState,
	flexRender,
	getCoreRowModel,
	getExpandedRowModel,
	useReactTable,
} from "@tanstack/react-table";

import { useTableDimensions } from "./useTableDimensions";
import { TableLoader } from "./TableLoader";
import { Text } from "../text/Text";
import { SortOrderType } from "./SortOrder/SortOrder";
import { TableCellHeader } from "./TableCellHeader/TableCellHeader";
import { TableCell } from "./TableCell/TableCell";
import styled from "styled-components";

export interface TableProps {
	messages: any;
	data: any[];
	columns: any[];
	loading?: boolean;
	lockLeftColumn?: boolean;
	lockRightColumn?: boolean;
	hideHeader?: boolean;
	loadingHeight?: number;
	onSortingChange?: (sortingState: SortingState) => Promise<void> | void;
	renderExpandedRowComponent?: (props: { row: Row<any> }) => React.ReactElement;
	className?: string;
	allowRowSelection?: boolean;
	onRowSelectionChange?: (selectedRows: object) => void;
	selectRowProperty?: string;
	emptyElementsText?: string;
	initialSorting?: SortingState;
}

const StyledTable = styled.table`
    width: 100%;
    overflow: auto;
    background-color: white;
    border: 1px solid ${({ theme }: any) => theme.colors.border};
    border-radius: ${({ theme }: any) => theme.borderRadius}px;
    border-collapse: separate;
    border-spacing: 0;

    tr:last-child {
        td {
            border-bottom: none;
        }
    }

    td, th {
        border-right: 1px solid ${({ theme }: any) => theme.colors.border};

        &:last-child {
            border-right: none;
        }
    }
`

const TextNotFound = styled.td`
    text-align: center;
    padding: ${({ theme }: any) => theme.spacing.lg}px;
`

const sortingStatus = (sorting: SortingState, accessorKey: string): SortOrderType => {
	const sort = sorting.find((s) => s.id === accessorKey);
	if (!sort) return "default";
	return sort?.desc ? "desc" : "asc";
};

export const Table = ({
	data,
	columns,
	loading = false,
	loadingHeight,
	hideHeader = false,
	allowRowSelection,
	renderExpandedRowComponent,
	onSortingChange,
	onRowSelectionChange,
	selectRowProperty,
    emptyElementsText = "No hay elementos para mostrar",
    initialSorting = [],
}: TableProps) => {
	const [sorting, setSorting] = useState<SortingState>(initialSorting || []);
	const [rowSelection, setRowSelection] = React.useState({});

	const { ref, height: tbodyHeight } = useTableDimensions(data);
	const expandable = !!renderExpandedRowComponent;
	const getRowCanExpand = () => expandable;

	const table = useReactTable({
		data,
		columns,
		getRowCanExpand,
		state: {
			sorting,
			rowSelection,
		},
		manualSorting: true,
		getCoreRowModel: getCoreRowModel(),
		getExpandedRowModel: getExpandedRowModel(),
		onSortingChange: setSorting,
		enableRowSelection: allowRowSelection,
		onRowSelectionChange: setRowSelection,
		getRowId: (row) => row[selectRowProperty || "id"],
	});

	useEffect(() => {
		onSortingChange && onSortingChange(sorting);
	}, [sorting]);

	useEffect(() => {
		onRowSelectionChange && onRowSelectionChange(rowSelection);
	}, [rowSelection]);

	const rowModel = useMemo(() => table.getRowModel(), [data, columns]);

	const headers = table.getFlatHeaders();

	return (
		<div data-testid={'table'}>
			<StyledTable>
				{!hideHeader && (
					<thead>
						<tr>
							{headers.map((header, i) => {
								// @ts-ignore
								const { enableSorting, align, width } = header.column.columnDef;
								return (
									<TableCellHeader
										key={header.id}
										enableSorting={enableSorting}
										align={align}
										sortType={sortingStatus(
											sorting,
											// @ts-ignore
											header.column.columnDef.accessorKey ||
												header.column.columnDef.id
										)}
										onClick={
											enableSorting
												? header.column.getToggleSortingHandler()
												: () => {}
										}
										width={width}
									>
										{flexRender(
											header.column.columnDef.header,
											header.getContext()
										)}
									</TableCellHeader>
								);
							})}
						</tr>
					</thead>
				)}
				<tbody ref={ref}>
					{loading ? (
						<TableLoader height={loadingHeight || tbodyHeight} />
					) : rowModel?.rows.length === 0 ? (
						<tr>
							<TextNotFound colSpan={headers.length}>
								<Text size='xs' textAlign='center' color='fade'>
									{emptyElementsText}
								</Text>
							</TextNotFound>
						</tr>
					) : (
						rowModel?.rows.map((row, rowIndex) => (
							<React.Fragment key={row.id}>
								<tr>
									{row.getVisibleCells().map((cell, cellIndex) => {
										const meta: any =
											cell.column.columnDef.meta || (() => ({}));
										// @ts-ignore
										const align = cell.column.columnDef.align;
										// @ts-ignore
										const verticalAlign = cell.column.columnDef.verticalAlign;
										// @ts-ignore
										const className = cell.column.columnDef.className;
										return (
											<TableCell
												key={cell.id}
												{...meta(cell)}
												verticalAlign={verticalAlign}
												align={align}
												className={className}
											>
												{flexRender(
													cell.column.columnDef.cell,
													cell.getContext()
												)}
											</TableCell>
										);
									})}
								</tr>

								{row.getIsExpanded() && renderExpandedRowComponent?.({ row })}
							</React.Fragment>
						))
					)}
				</tbody>
			</StyledTable>
		</div>
	);
};
