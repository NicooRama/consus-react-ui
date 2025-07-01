import type {Meta, StoryObj} from '@storybook/react';
import { Table } from './Table';
import { dataExamples } from '../Table/data.examples';
import { columnExamples, columnsWithSorting } from '../Table/column.examples';

const meta: any = {
    title: 'Table/Table',
    component: Table,
    tags: ['autodocs'],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const data = dataExamples;
const columns = columnExamples;

export const Primary: Story = {
    args: {
        data,
        columns,
    },
};

export const WithoutData: Story = {
    args: {
        data: [],
        columns,
    },
};

export const Loading: Story = {
    args: {
        data,
        columns,
        loading: true,
        loadingHeight: 350
    },
};

export const WithSorting: Story = {
    args: {
        data,
        columns: columnsWithSorting,
        onSortingChange: (sorting) => {
            console.log(sorting);
        },
    },
};