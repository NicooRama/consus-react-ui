import type {Meta, StoryObj} from '@storybook/react';
import { TableCell } from './TableCell';

const meta: any = {
    title: 'Table/TableCell',
    component: TableCell,
    tags: ['autodocs'],
} satisfies Meta<typeof TableCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        children: 'Celda',
    },
};
