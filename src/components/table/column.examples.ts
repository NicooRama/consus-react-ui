import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<any>();

export const columnExamples = [
    columnHelper.accessor("name", {
        header: "Nombre",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("lastName", {
        header: "Apellido",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("age", {
        header: "Edad",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('email', {
        header: "Email",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('phone', {
        header: "Teléfono",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('createdAt', {
        header: "Fecha de creación",
        cell: (info) => info.getValue(),
    }),
    columnHelper.accessor('updatedAt', {
        header: "Fecha de actualización",
        cell: (info) => info.getValue(),
    }),
];

export const columnsWithSorting = [
    columnHelper.accessor("name", {
        header: "Nombre",
        cell: (info) => info.getValue(),
        enableSorting: true,
        // @ts-ignore
        width: '50%'
    }),
    columnHelper.accessor("lastName", {
        header: "Apellido",
        cell: (info) => info.getValue(),
        enableSorting: true,
    }),
    columnHelper.accessor("age", {
        header: "Edad",
        cell: (info) => info.getValue(),
        enableSorting: true,
    }),
    columnHelper.accessor('email', {
        header: "Email",
        cell: (info) => info.getValue(),
        enableSorting: true,
    }),
    columnHelper.accessor('phone', {
        header: "Teléfono",
        cell: (info) => info.getValue(),
        enableSorting: true,
    }),
    columnHelper.accessor('createdAt', {
        header: "Fecha de creación",
        cell: (info) => info.getValue(),
        enableSorting: true,
    }),
    columnHelper.accessor('updatedAt', {
        header: "Fecha de actualización con header largo para probar",
        cell: (info) => info.getValue(),
        enableSorting: true,
    }),
];
