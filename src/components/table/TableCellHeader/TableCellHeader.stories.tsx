import type {Meta, StoryObj} from '@storybook/react';
import { TableCellHeader } from './TableCellHeader';

const meta: any = {
    title: 'Table/TableCellHeader',
    component: TableCellHeader,
    tags: ['autodocs'],
} satisfies Meta<typeof TableCellHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        children: 'Encabezado',
    },
};
